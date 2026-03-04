import React from "react";
import FeatureToggle from "./FeatureToggle";

function App() {
  return (
    <div style={{ padding: "40px" }}>
      <h1>Feature Toggle Demo</h1>

      <h2>Normal Test Cases</h2>

      <FeatureToggle isEnabled={true} featureName="Dark Mode" />
      <FeatureToggle isEnabled={false} featureName="Notifications" />
      <FeatureToggle isEnabled={true} featureName="Search Bar" />

      <h2>Edge Test Cases</h2>

      <FeatureToggle isEnabled={true} featureName="" />

      <FeatureToggle
        isEnabled={false}
        featureName="This is a very long feature name used to test how the layout handles long strings in the component"
      />

      <FeatureToggle isEnabled={"true"} featureName="Profile Page" />

    </div>
  );
}

export default App;