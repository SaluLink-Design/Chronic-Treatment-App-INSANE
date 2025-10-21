# SaluLink Chronic Treatment App

A comprehensive medical documentation application designed to assist medical specialists in documenting, analyzing, and managing chronic cardiovascular and endocrine conditions in a compliant and structured manner.

## Features

### 8-Step Workflow Process

1. **Patient Note Input** - Enter patient assessment notes, symptoms, findings, or preliminary diagnosis
2. **ClinicalBERT Analysis** - AI-powered analysis to identify potential chronic conditions
3. **ICD-10 Mapping** - Select appropriate ICD-10 codes for the confirmed condition
4. **Treatment Basket Selection** - Choose diagnostic and management procedures with coverage limits
5. **Test Results** - Upload files or input test results for each selected procedure
6. **Medicine Selection** - Select medicines based on medical plan coverage and CDA values
7. **Prescription & Motivation** - Write prescriptions for covered medicines and motivations for uncovered ones
8. **Claim Summary** - Review and export complete PMB-aligned chronic treatment record

### Key Components

- **ClinicalBERT Integration** - Automated medical note interpretation
- **Authi 1.0 AI Assistant** - Condition classification and treatment mapping
- **PMB Compliance** - Prescribed Minimum Benefit rules alignment
- **Medical Plan Coverage** - Support for Core, Priority, Saver, Executive, and Comprehensive plans
- **ICD-10 Code Mapping** - Comprehensive cardiovascular and endocrine condition codes
- **Treatment Baskets** - Diagnostic and ongoing management procedures
- **Medicine Database** - Complete medicine list with CDA values and coverage rules

## Technology Stack

- **Frontend**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Data Processing**: CSV parsing for medical databases
- **State Management**: React Context API
- **Responsive Design**: Optimized for iPad Pro 12.9" and desktop

## Data Sources

The application uses three CSV datasets:

1. **Cardiovascular and Endocrine Conditions.csv** - ICD-10 codes and descriptions
2. **Cardiovascular and Endocrine Medicine.csv** - Medicine database with CDA values and coverage
3. **Cardiovascular and Endocrine Treatments.csv** - Diagnostic and management procedures

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Project Structure

```
src/
├── app/                    # Next.js app directory
├── components/             # React components
│   ├── steps/             # Workflow step components
│   ├── Layout.tsx         # Main layout component
│   ├── Sidebar.tsx        # Navigation sidebar
│   └── Workflow.tsx       # Workflow orchestrator
├── context/               # React context for state management
├── types/                 # TypeScript type definitions
└── utils/                 # Utility functions and data loaders
```

## Usage

1. **Start a New Case**: Click "New Case" to begin the workflow
2. **Enter Patient Notes**: Input patient assessment information
3. **Review AI Analysis**: Select the most appropriate condition from ClinicalBERT results
4. **Map ICD-10 Codes**: Choose the correct ICD-10 code for the condition
5. **Select Treatments**: Pick diagnostic and management procedures with appropriate counts
6. **Upload Results**: Provide supporting documentation for each procedure
7. **Choose Medicines**: Select medicines based on medical plan coverage
8. **Write Prescriptions**: Create prescriptions for covered medicines and motivations for uncovered ones
9. **Export Claim**: Generate and download the complete claim summary

## Medical Plan Support

The application supports all major South African medical plans:

- **Core Plans** - Basic coverage with standard CDA values
- **Priority Plans** - Enhanced coverage options
- **Saver Plans** - Cost-effective coverage
- **Executive Plans** - Premium coverage with higher CDA values
- **Comprehensive Plans** - Full coverage with maximum benefits

## Compliance Features

- **PMB Alignment** - Ensures compliance with Prescribed Minimum Benefit rules
- **Medical Scheme Coverage** - Validates coverage based on selected plan
- **ICD-10 Standards** - Uses official ICD-10 coding system
- **Audit Trail** - Complete documentation of all decisions and selections
- **Export Functionality** - Generates structured claim summaries

## Contributing

This application is designed for medical professionals and healthcare administrators. When contributing:

1. Ensure all medical data remains accurate and up-to-date
2. Maintain compliance with South African medical regulations
3. Test thoroughly with real medical scenarios
4. Follow TypeScript best practices
5. Maintain responsive design for tablet and desktop use

## License

This project is proprietary software designed for SaluLink medical documentation purposes.

## Support

For technical support or medical compliance questions, please contact the SaluLink development team.