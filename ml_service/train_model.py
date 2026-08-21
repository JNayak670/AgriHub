import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import pickle

# 1. Load the dataset
df = pd.read_csv('Crop_recommendation.csv')

# 2. Separate features (X) and the target label (y)
# These must match the exact data points Node.js is sending
X = df[['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']]
y = df['label']

# 3. Train the model
print("Training model...")
clf = RandomForestClassifier(n_estimators=100, random_state=42)
clf.fit(X, y)

# 4. Export the trained model
with open('model.pkl', 'wb') as f:
    pickle.dump(clf, f)
    
print("Success! Model trained and saved as model.pkl")