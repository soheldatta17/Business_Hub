const express = require('express');
const cors = require('cors');
const fs = require('fs').promises;
const path = require('path');
const cron = require('node-cron');
const { scrapeUdyamData } = require('./scraping/udyamScraper');

const app = express();
const PORT = process.env.PORT || 3001;
const DATA_FILE = path.join(__dirname, 'data', 'businesses.json');

// Middleware
app.use(cors());
app.use(express.json());

// Ensure data directory exists
const initializeDataFile = async () => {
  try {
    const dataDir = path.dirname(DATA_FILE);
    await fs.mkdir(dataDir, { recursive: true });
    
    try {
      await fs.access(DATA_FILE);
    } catch {
      await fs.writeFile(DATA_FILE, JSON.stringify([]));
    }
  } catch (error) {
    console.error('Failed to initialize data file:', error);
  }
};

// Helper functions
const readBusinesses = async () => {
  try {
    const data = await fs.readFile(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading businesses:', error);
    return [];
  }
};

const writeBusinesses = async (businesses) => {
  try {
    await fs.writeFile(DATA_FILE, JSON.stringify(businesses, null, 2));
  } catch (error) {
    console.error('Error writing businesses:', error);
    throw error;
  }
};

const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Routes

// Get all businesses
app.get('/api/businesses', async (req, res) => {
  try {
    const businesses = await readBusinesses();
    res.json(businesses);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch businesses' });
  }
});

// Get business by ID
app.get('/api/businesses/:id', async (req, res) => {
  try {
    const businesses = await readBusinesses();
    const business = businesses.find(b => b.id === req.params.id);
    
    if (!business) {
      return res.status(404).json({ error: 'Business not found' });
    }
    
    res.json(business);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch business' });
  }
});

// Create new business
app.post('/api/businesses', async (req, res) => {
  try {
    const businesses = await readBusinesses();
    const newBusiness = {
      id: generateId(),
      ...req.body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: req.body.status || 'pending'
    };
    
    businesses.push(newBusiness);
    await writeBusinesses(businesses);
    
    res.status(201).json(newBusiness);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create business' });
  }
});

// Update business
app.put('/api/businesses/:id', async (req, res) => {
  try {
    const businesses = await readBusinesses();
    const index = businesses.findIndex(b => b.id === req.params.id);
    
    if (index === -1) {
      return res.status(404).json({ error: 'Business not found' });
    }
    
    businesses[index] = {
      ...businesses[index],
      ...req.body,
      updatedAt: new Date().toISOString()
    };
    
    await writeBusinesses(businesses);
    res.json(businesses[index]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update business' });
  }
});

// Delete business
app.delete('/api/businesses/:id', async (req, res) => {
  try {
    const businesses = await readBusinesses();
    const filteredBusinesses = businesses.filter(b => b.id !== req.params.id);
    
    if (filteredBusinesses.length === businesses.length) {
      return res.status(404).json({ error: 'Business not found' });
    }
    
    await writeBusinesses(filteredBusinesses);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete business' });
  }
});

// Scrape Udyam data
app.post('/api/scrape-udyam', async (req, res) => {
  try {
    const { udyamNumber } = req.body;
    
    if (!udyamNumber) {
      return res.status(400).json({ error: 'Udyam number is required' });
    }
    
    const scrapedData = await scrapeUdyamData(udyamNumber);
    
    // Update the business with scraped data
    const businesses = await readBusinesses();
    const businessIndex = businesses.findIndex(b => b.udyamNumber === udyamNumber);
    
    if (businessIndex !== -1) {
      businesses[businessIndex] = {
        ...businesses[businessIndex],
        scrapedData: {
          lastUpdated: new Date().toISOString(),
          registrationStatus: scrapedData.status || 'Active',
          additionalInfo: scrapedData
        },
        updatedAt: new Date().toISOString()
      };
      
      await writeBusinesses(businesses);
    }
    
    res.json({
      success: true,
      data: scrapedData
    });
  } catch (error) {
    console.error('Scraping error:', error);
    res.status(500).json({ 
      error: 'Failed to scrape Udyam data',
      details: error.message 
    });
  }
});

// Get analytics data
app.get('/api/analytics', async (req, res) => {
  try {
    const businesses = await readBusinesses();
    
    const analytics = {
      totalBusinesses: businesses.length,
      verifiedBusinesses: businesses.filter(b => b.status === 'verified').length,
      pendingBusinesses: businesses.filter(b => b.status === 'pending').length,
      rejectedBusinesses: businesses.filter(b => b.status === 'rejected').length,
      byType: {
        manufacturing: businesses.filter(b => b.businessType === 'manufacturing').length,
        service: businesses.filter(b => b.businessType === 'service').length,
        trading: businesses.filter(b => b.businessType === 'trading').length,
      },
      byState: businesses.reduce((acc, business) => {
        acc[business.state] = (acc[business.state] || 0) + 1;
        return acc;
      }, {}),
      monthlyRegistrations: getMonthlyRegistrations(businesses)
    };
    
    res.json(analytics);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

// Helper function for monthly registrations
const getMonthlyRegistrations = (businesses) => {
  const monthlyData = {};
  
  businesses.forEach(business => {
    const date = new Date(business.createdAt);
    const monthYear = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    monthlyData[monthYear] = (monthlyData[monthYear] || 0) + 1;
  });
  
  return monthlyData;
};

// Scheduled task to update business data (runs daily at 2 AM)
cron.schedule('0 2 * * *', async () => {
  console.log('Running scheduled Udyam data update...');
  
  try {
    const businesses = await readBusinesses();
    const businessesWithUdyam = businesses.filter(b => b.udyamNumber);
    
    for (const business of businessesWithUdyam) {
      try {
        const scrapedData = await scrapeUdyamData(business.udyamNumber);
        
        const businessIndex = businesses.findIndex(b => b.id === business.id);
        businesses[businessIndex] = {
          ...businesses[businessIndex],
          scrapedData: {
            lastUpdated: new Date().toISOString(),
            registrationStatus: scrapedData.status || 'Active',
            additionalInfo: scrapedData
          },
          updatedAt: new Date().toISOString()
        };
      } catch (error) {
        console.error(`Failed to update ${business.udyamNumber}:`, error);
      }
    }
    
    await writeBusinesses(businesses);
    console.log('Scheduled update completed');
  } catch (error) {
    console.error('Scheduled update failed:', error);
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
const startServer = async () => {
  await initializeDataFile();
  
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`API endpoints available at http://localhost:${PORT}/api`);
  });
};

startServer();