import os
import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split, GridSearchCV
from sklearn.preprocessing import StandardScaler, LabelEncoder
from sklearn.ensemble import RandomForestClassifier, GradientBoostingClassifier, VotingClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, classification_report, confusion_matrix
from sklearn.feature_selection import SelectKBest, f_classif
from imblearn.over_sampling import SMOTE
from joblib import dump, load
import warnings

warnings.filterwarnings('ignore')

# Ensure models folder exists
os.makedirs('./models', exist_ok=True)

# Load dataset
df = pd.read_csv("C:/Users/AK.COM/Downloads/Ahmed/Ahmed/Backend/Prediction/students_dropout_academic_success.csv")
print(df.head())

# 1. EDA
print("="*50)
print("EXPLORATORY DATA ANALYSIS")
print("="*50)
print("Dataset Shape:", df.shape)
print("\nDataset Info:")
print(df.info())
print("\nFirst 5 rows:")
print(df.head())
print("\nMissing Values:")
print(df.isnull().sum())
print("\nTarget Variable Distribution:")
print(df['target'].value_counts())

# 3. Preprocessing
print("\n" + "="*50)
print("DATA PREPROCESSING")
print("="*50)

# Drop rows with missing values
df = df.dropna()

# Encode categorical variables
categorical_cols = df.select_dtypes(include=['object']).columns.tolist()
categorical_cols.remove('target')  # Remove target column

label_encoders = {}
for col in categorical_cols:
    le = LabelEncoder()
    df[col] = le.fit_transform(df[col].astype(str))
    label_encoders[col] = le

# Encode target variable
target_encoder = LabelEncoder()
df['target_encoded'] = target_encoder.fit_transform(df['target'])

# Separate features and target
X = df.drop(['target', 'target_encoded'], axis=1)
y = df['target_encoded']

# Feature selection
selector = SelectKBest(score_func=f_classif, k=15)
X_selected = selector.fit_transform(X, y)
selected_features = X.columns[selector.get_support()].tolist()
print("Selected Features:", selected_features)
X = X[selected_features]

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# Apply SMOTE to handle class imbalance (oversampling the minority class)
smote = SMOTE(random_state=42)
X_train_resampled, y_train_resampled = smote.fit_resample(X_train, y_train)

# Scale features
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train_resampled)
X_test_scaled = scaler.transform(X_test)

# 4. Model Training
print("\n" + "="*50)
print("MODEL TRAINING")
print("="*50)

# Initialize models
models = {
    'Random Forest': RandomForestClassifier(n_estimators=100, random_state=42),
    'Gradient Boosting': GradientBoostingClassifier(n_estimators=100, random_state=42),
    'Logistic Regression': LogisticRegression(max_iter=1000, random_state=42)
}

# Train and evaluate individual models
results = {}
for name, model in models.items():
    print(f"\nTraining {name}...")
    model.fit(X_train_scaled, y_train_resampled)
    y_pred = model.predict(X_test_scaled)

    accuracy = accuracy_score(y_test, y_pred)
    precision = precision_score(y_test, y_pred, average='weighted')
    recall = recall_score(y_test, y_pred, average='weighted')
    f1 = f1_score(y_test, y_pred, average='weighted')

    results[name] = {'accuracy': accuracy, 'precision': precision, 'recall': recall, 'f1': f1, 'model': model}

    print(f"{name} Results:")
    print(f"Accuracy: {accuracy:.4f}")
    print(f"Precision: {precision:.4f}")
    print(f"Recall: {recall:.4f}")
    print(f"F1 Score: {f1:.4f}")

# Ensemble model
print("\nTraining Ensemble Model (Voting Classifier)...")
ensemble_model = VotingClassifier(
    estimators=[('rf', models['Random Forest']),
                ('gb', models['Gradient Boosting']),
                ('lr', models['Logistic Regression'])],
    voting='soft'
)
ensemble_model.fit(X_train_scaled, y_train_resampled)
y_pred_ensemble = ensemble_model.predict(X_test_scaled)

accuracy_ensemble = accuracy_score(y_test, y_pred_ensemble)
precision_ensemble = precision_score(y_test, y_pred_ensemble, average='weighted')
recall_ensemble = recall_score(y_test, y_pred_ensemble, average='weighted')
f1_ensemble = f1_score(y_test, y_pred_ensemble, average='weighted')

results['Ensemble'] = {'accuracy': accuracy_ensemble, 'precision': precision_ensemble,
                       'recall': recall_ensemble, 'f1': f1_ensemble, 'model': ensemble_model}

print("Ensemble Model Results:")
print(f"Accuracy: {accuracy_ensemble:.4f}")
print(f"Precision: {precision_ensemble:.4f}")
print(f"Recall: {recall_ensemble:.4f}")
print(f"F1 Score: {f1_ensemble:.4f}")

# 5. Model Comparison
print("\n" + "="*50)
print("MODEL COMPARISON")
print("="*50)
comparison_df = pd.DataFrame({
    'Model': list(results.keys()),
    'Accuracy': [results[m]['accuracy'] for m in results],
    'Precision': [results[m]['precision'] for m in results],
    'Recall': [results[m]['recall'] for m in results],
    'F1 Score': [results[m]['f1'] for m in results]
})
print(comparison_df)

# 6. Determine Best Model
best_model_name = max(results, key=lambda x: results[x]['accuracy'])
best_model = results[best_model_name]['model']
print(f"\nBest Model Selected: {best_model_name}")

# Predictions on full dataset
df['prediction'] = best_model.predict(scaler.transform(X[selected_features]))
df['prediction_label'] = target_encoder.inverse_transform(df['prediction'])

# Save best model and scaler using joblib
dump(best_model, './models/dropout_best_model.joblib')
dump(scaler, './models/scaler.joblib')
dump(target_encoder, './models/target_encoder.joblib')

print("Best model, scaler, and target encoder saved with joblib.")

# 7. Detailed Classification Report
y_pred_best = best_model.predict(X_test_scaled)
print("\n" + "="*50)
print("DETAILED CLASSIFICATION REPORT")
print("="*50)
print(f"Best Model: {best_model_name}")
print(classification_report(y_test, y_pred_best, target_names=target_encoder.classes_))

# 8. Final Summary
print("\n" + "="*50)
print("FINAL SUMMARY")
print("="*50)
print(f"Best performing model: {best_model_name}")
print(f"Best accuracy: {results[best_model_name]['accuracy']:.4f}")
print(f"Selected features: {selected_features}")
print(f"Total samples: {len(df)}")
print(f"Training samples: {len(X_train_resampled)}")
print(f"Testing samples: {len(X_test)}")

# 9. Confusion Matrix
cm = confusion_matrix(y_test, y_pred_best)
print("\nConfusion Matrix:")
print(cm)
