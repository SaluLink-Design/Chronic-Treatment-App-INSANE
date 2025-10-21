# SaluLink Chronic Treatment App - Demo Data

## Sample Patient Notes for Testing

### Cardiac Failure Example
```
Patient presents with acute on chronic diastolic heart failure in the setting of volume overload due to sepsis. 
Patient has a history of hypertension and diabetes. Currently experiencing shortness of breath, swelling of the legs, 
and fatigue for the past two weeks. Blood pressure elevated at 160/95. Chest X-ray shows pulmonary congestion.
```

### Diabetes Type 2 Example
```
Patient with poorly controlled Type 2 diabetes mellitus. HbA1c is 9.2%. Patient reports increased thirst, 
frequent urination, and blurred vision over the past month. Blood glucose levels consistently elevated above 200 mg/dL. 
Patient has been non-compliant with metformin therapy.
```

### Hypertension Example
```
Patient presents with elevated blood pressure readings over the past three months. Home monitoring shows 
consistently high readings above 140/90. Patient reports occasional headaches and dizziness. 
No signs of end-organ damage on initial assessment.
```

## Testing Workflow

1. **Start the application** by running `npm run dev`
2. **Navigate to** http://localhost:3000
3. **Enter one of the sample patient notes** in Step 1
4. **Follow the workflow** through all 8 steps
5. **Test different medical plans** in Step 6
6. **Export the claim summary** in Step 8

## Expected Results

### Cardiac Failure Workflow
- ClinicalBERT should identify "Cardiac Failure" with high confidence
- ICD-10 codes like I50.0, I50.1, I50.9 should be available
- Treatment options should include ECG, Echocardiography, BNP, etc.
- Medicine options should include ACE inhibitors, diuretics, beta-blockers

### Diabetes Type 2 Workflow
- ClinicalBERT should identify "Diabetes Mellitus Type 2" with high confidence
- ICD-10 codes like E11.9, E11.1 should be available
- Treatment options should include HbA1c, glucose monitoring, etc.
- Medicine options should include metformin, sulfonylureas, insulin

### Hypertension Workflow
- ClinicalBERT should identify "Hypertension" with moderate confidence
- ICD-10 codes should be available for hypertensive conditions
- Treatment options should include blood pressure monitoring, ECG
- Medicine options should include ACE inhibitors, ARBs, diuretics

## Medical Plan Testing

Test each medical plan type to verify:
- **Core/Priority/Saver**: Limited medicine coverage, standard CDA values
- **Executive/Comprehensive**: Enhanced coverage, higher CDA values
- **Coverage validation**: Some medicines should show "Not Covered" status
- **Motivation requirements**: Uncovered medicines should require justification

## File Upload Testing

In Step 5 (Test Results), test:
- **Image uploads**: PNG, JPG files
- **PDF uploads**: Test result documents
- **Text input**: Manual result entry
- **Multiple files**: Upload several files per procedure

## Export Testing

In Step 8 (Claim Summary), verify:
- **Complete data**: All workflow data is included
- **File generation**: Text file is created and downloaded
- **Data accuracy**: Exported data matches input selections
- **Format compliance**: Structured format for medical claims
