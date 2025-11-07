import React, { useState } from "react";
import Alerts from "./components/Alerts";
import Routes from "./components/Routes";
import Outage from "./components/Outage";
import ImageUpload from "./components/ImageUpload";
import Onboarding from "./components/Onboarding";
import Notifications from "./components/Notifications";
import ServicesDirectory from "./components/ServicesDirectory";

function App() {
  const [tab, setTab] = useState("onboarding");
  const [user, setUser] = useState(null);

  const handleOnboardComplete = (profile) => {
    setUser(profile);
    setTab("alerts");
  };

  return (
    <div className="container">
      {/* Header Section */}
      <div className="header">
        <div>
          <h1>CityAssist —  UI</h1>
          <p>
            <span style={{ color: "lightgreen" }}>●</span> Backend connected
            successfully (FastAPI running)
          </p>
        </div>

        {/*  Navigation Tabs */}
        {user && (
          <div>
            <button
              className={tab === "alerts" ? "active" : ""}
              onClick={() => setTab("alerts")}
            >
              <i className="fa-solid fa-bell"></i> Alerts
            </button>

            <button
              className={tab === "routes" ? "active" : ""}
              onClick={() => setTab("routes")}
            >
              <i className="fa-solid fa-road"></i> Routes
            </button>

            <button
              className={tab === "outage" ? "active" : ""}
              onClick={() => setTab("outage")}
            >
              <i className="fa-solid fa-bolt"></i> Outage
            </button>

            <button
              className={tab === "image" ? "active" : ""}
              onClick={() => setTab("image")}
            >
              <i className="fa-solid fa-camera"></i> Report
            </button>

            <button
              className={tab === "notifications" ? "active" : ""}
              onClick={() => setTab("notifications")}
            >
              <i className="fa-solid fa-bell-concierge"></i> Notifications
            </button>

            <button
              className={tab === "services" ? "active" : ""}
              onClick={() => setTab("services")}
            >
              <i className="fa-solid fa-hospital"></i> Services
            </button>
          </div>
        )}
      </div>

      {/*  Content Section */}
      <div style={{ marginTop: 20 }}>
        {tab === "onboarding" && <Onboarding onComplete={handleOnboardComplete} />}
        {tab === "alerts" && <Alerts />}
        {tab === "routes" && <Routes />}
        {tab === "outage" && <Outage />}
        {tab === "image" && <ImageUpload />}
        {tab === "notifications" && <Notifications />}
        {tab === "services" && <ServicesDirectory />}
      </div>

      {/*  Footer */}
      <div
        style={{
          textAlign: "center",
          marginTop: 40,
          fontSize: "13px",
          color: "#64748b",
        }}
      >
  
      </div>
    </div>
  );
}

export default App;
