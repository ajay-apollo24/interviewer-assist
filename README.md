# Interview Helper - Google Meet Add-on

A Google Meet add-on that helps interviewers conduct structured interviews with intelligent question suggestions and progress tracking.

## 🎯 Features

- **Role-based Questions**: Pre-built question banks for Developer, PM, Designer, and Data Scientist roles
- **Interview Rounds**: Support for Problem Solving, System Design, Behavioral, and Coding rounds
- **Smart Suggestions**: AI-ready question recommendation system based on interview progress
- **Real-time Tracking**: Track asked questions, ratings, and detailed notes
- **Custom Questions**: Add your own questions on the fly
- **Meet Integration**: Seamless integration with Google Meet sidebar

## 📁 Project Structure

```
interview-helper/
├── README.md                          # Main project documentation
├── TESTING.md                         # Comprehensive testing guide
├── DEVELOPMENT.md                     # Development and deployment guide
├── docs/                              # Documentation
│   ├── ARCHITECTURE.md                # System architecture overview
│   ├── API.md                         # API reference
│   └── CHANGELOG.md                   # Version history
├── src/                               # Source code
│   ├── meet-interview-addon/          # Google Apps Script add-on
│   │   ├── appsscript.json           # Apps Script manifest
│   │   ├── Code.gs                   # Main application code
│   │   └── README.md                 # Add-on specific documentation
│   └── utils/                         # Utility scripts
├── tests/                             # Test files and scenarios
│   ├── manual-test-cases.md          # Manual testing scenarios
│   └── sample-data.json              # Sample test data
└── deployment/                        # Deployment configurations
    ├── clasp.json.template           # Clasp configuration template
    └── deployment-checklist.md       # Pre-deployment checklist
```

## 🚀 Quick Start

1. **Setup**: Follow the [DEVELOPMENT.md](DEVELOPMENT.md) guide to set up your development environment
2. **Deploy**: Use the Apps Script editor or clasp to deploy the add-on
3. **Test**: Follow the [TESTING.md](TESTING.md) guide to test all functionality
4. **Use**: Open Google Meet and access the add-on from the sidebar

## 📖 Documentation

- [Architecture Overview](docs/ARCHITECTURE.md) - System design and components
- [Development Guide](DEVELOPMENT.md) - Setup, development, and deployment
- [Testing Guide](TESTING.md) - Comprehensive testing procedures
- [API Reference](docs/API.md) - Function and data structure reference

## 🔧 Technology Stack

- **Platform**: Google Apps Script
- **UI Framework**: Google Workspace Add-ons (CardService)
- **Storage**: PropertiesService (user properties)
- **Integration**: Google Meet Add-on API

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Follow the testing guidelines in TESTING.md
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.
