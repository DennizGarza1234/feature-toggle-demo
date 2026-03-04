import React from "react";

const FeatureToggle = ({ isEnabled, featureName }) => {
  return (
    <div style={{ margin: "10px 0", padding: "10px", borderRadius: "6px" }}>
      {isEnabled ? (
        <div style={{ border: "1px solid green", padding: "10px" }}>
           {featureName}
        </div>
      ) : (
        <div style={{ border: "1px solid red", padding: "10px" }}>
           Feature {featureName} is disabled
        </div>
      )}
    </div>
  );
};

export default FeatureToggle;