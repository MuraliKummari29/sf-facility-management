# SF Facility Management System

A comprehensive Salesforce application for managing healthcare facilities, staffing, and location-based services.

## 🏥 Overview

This Salesforce application provides a complete solution for facility management with features including:
- **Nearby Facilities Locator** - Find and display nearby healthcare facilities
- **Staffing Management** - Visual staffing charts and resource allocation
- **Custom Objects** - Extended Account, Contact, and other standard objects
- **Lightning Web Components** - Modern, responsive UI components
- **Automated Workflows** - Streamlined business processes

## 🚀 Features

### Core Components
- **Nearby Facilities LWC** - Interactive map-based facility finder
- **Staffing Bar Chart LWC** - Visual representation of staffing data
- **Custom Account Fields** - Enhanced facility and chain management
- **Automated Triggers** - Self-assignment validation and limits
- **Flow Automation** - Cascade sales status and child facility counting

### Key Functionality
- 📍 **Location Services** - GPS coordinates and address management
- 👥 **Staffing Analytics** - Real-time staffing visualization
- 🏢 **Chain Management** - Multi-facility organization support
- 📊 **Data Visualization** - Interactive charts and dashboards
- 🔄 **Process Automation** - Automated workflows and validations

## 🛠️ Technical Stack

- **Salesforce Platform** - Core CRM and development platform
- **Lightning Web Components (LWC)** - Modern JavaScript framework
- **Apex Controllers** - Server-side business logic
- **Salesforce Flows** - Visual workflow automation
- **Chart.js** - Data visualization library
- **Jest** - Unit testing framework

## 📁 Project Structure

```
force-app/main/default/
├── lwc/                          # Lightning Web Components
│   ├── nearbyFacilities/         # Facility locator component
│   └── staffingBarChart/         # Staffing visualization component
├── classes/                      # Apex classes
│   ├── NearbyFacilitiesController.cls
│   └── StaffingChartController.cls
├── objects/                      # Custom objects and fields
│   ├── Account/                  # Enhanced Account object
│   ├── Contact/                  # Enhanced Contact object
│   └── [Other Standard Objects]  # Extended standard objects
├── triggers/                     # Apex triggers
│   └── LimitSelfAssignedAccounts.trigger
├── flows/                        # Salesforce Flows
│   ├── Cascade_Sales_Status_to_Children_V2.flow
│   └── count_child_facilities.flow
└── staticresources/              # Static resources
    └── chartjs.js               # Chart.js library
```

## 🚀 Getting Started

### Prerequisites
- Salesforce CLI (sfdx)
- Node.js (for LWC development)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/MuraliKummari29/sf-facility-management.git
   cd sf-facility-management
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Authenticate with Salesforce**
   ```bash
   sfdx auth:web:login -d -a MyDevHub
   ```

4. **Create a scratch org**
   ```bash
   sfdx force:org:create -s -f config/project-scratch-def.json -a facility-management
   ```

5. **Push source to org**
   ```bash
   sfdx force:source:push
   ```

6. **Assign permission sets**
   ```bash
   sfdx force:user:permset:assign -n Experience_Profile_Manager
   ```

7. **Open the org**
   ```bash
   sfdx force:org:open
   ```

## 🧪 Testing

Run the test suite to ensure everything is working correctly:

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:unit:coverage

# Run tests in watch mode
npm run test:unit:watch
```

## 📊 Custom Objects & Fields

### Account Enhancements
- `Is_Facility__c` - Boolean to identify facility accounts
- `Is_Chain__c` - Boolean to identify chain accounts
- `Facility_ID__c` - Unique facility identifier
- `Chain_ID__c` - Chain identifier
- `Latitude__c` / `Longitude__c` - GPS coordinates
- `Number_of_Beds__c` - Bed capacity
- `Number_of_Residents__c` - Current resident count
- `Sales_Status__c` - Sales pipeline status

### Contact Enhancements
- Standard contact fields with healthcare-specific customizations

## 🔧 Development

### Code Quality
- **ESLint** - JavaScript linting
- **Prettier** - Code formatting
- **Husky** - Git hooks for quality checks
- **Jest** - Unit testing

### Available Scripts
```bash
npm run lint              # Run ESLint
npm run prettier          # Format code
npm run test              # Run unit tests
npm run test:unit:watch   # Run tests in watch mode
```

## 📱 Lightning Web Components

### Nearby Facilities
- Interactive facility locator
- Map-based visualization
- Distance calculations
- Real-time data filtering

### Staffing Bar Chart
- Visual staffing representation
- Interactive charts
- Real-time data updates
- Responsive design

## 🔄 Automation & Workflows

### Triggers
- **LimitSelfAssignedAccounts** - Prevents excessive self-assignment of accounts

### Flows
- **Cascade Sales Status** - Automatically updates child facility status
- **Count Child Facilities** - Maintains accurate facility counts

## 📈 Deployment

### To Production
```bash
# Validate deployment
sfdx force:source:deploy -c -u production

# Deploy to production
sfdx force:source:deploy -u production
```

### To Sandbox
```bash
# Deploy to sandbox
sfdx force:source:deploy -u sandbox-alias
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Support

For support and questions:
- Create an issue in this repository
- Contact the development team

## 🏗️ Architecture

This application follows Salesforce best practices:
- **Separation of Concerns** - Clear separation between UI, business logic, and data
- **Component-Based Architecture** - Reusable Lightning Web Components
- **Declarative Development** - Leveraging Salesforce Flows and Process Builder
- **Test-Driven Development** - Comprehensive test coverage

---

**Built with ❤️ using Salesforce Lightning Platform**