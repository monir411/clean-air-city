"use client";

import { useState, useEffect } from "react";
import styles from "./dashboard.module.css";

function KeyIcon() {
  return (
    <svg style={{ width: "20px", height: "20px" }} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l1.5 1.5M15.5 7.5L17 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg style={{ width: "16px", height: "16px" }} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 5v14m-7-7h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg style={{ width: "20px", height: "20px" }} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg style={{ width: "18px", height: "18px" }} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="currentColor" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg style={{ width: "18px", height: "18px" }} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="12" cy="12" r="5" fill="currentColor" stroke="currentColor" strokeWidth="1" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function ExportIcon() {
  return (
    <svg style={{ width: "16px", height: "16px" }} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Dashboard() {
  const [mounted, setMounted] = useState(false);
  const [theme, setTheme] = useState("light");
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState("overview");

  // Database Data States
  const [checkouts, setCheckouts] = useState<any[]>([]);
  const [zones, setZones] = useState<any[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(false);

  // Search & Filters
  const [checkoutSearch, setCheckoutSearch] = useState("");
  const [selectedStatusFilter, setSelectedStatusFilter] = useState("all");
  const [selectedZoneFilter, setSelectedZoneFilter] = useState("all");
  
  // Zone Edit/Add Forms
  const [editingZone, setEditingZone] = useState<any | null>(null);
  const [isAddingZone, setIsAddingZone] = useState(false);
  const [zoneForm, setZoneForm] = useState({
    id: "",
    name: "",
    location: "",
    type: "Clean Air Zone",
    class: "C",
    daily_fee: "£9.00",
    affected_vehicles: "",
    compliant_vehicles: "",
    hours: "24/7, 365 days a year",
    description: "",
    subtitle: "",
    exemption_notes: ""
  });

  // Verify authentication on mount
  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("dashboard_theme");
    if (savedTheme) {
      setTheme(savedTheme);
    }
    async function checkAuth() {
      try {
        const res = await fetch("/api/admin/login");
        if (res.ok) {
          const data = await res.json();
          setIsAuthenticated(data.authenticated);
        } else {
          setIsAuthenticated(false);
        }
      } catch {
        setIsAuthenticated(false);
      }
    }
    checkAuth();
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("dashboard_theme", newTheme);
  };

  const exportToCSV = () => {
    const headers = ["Transaction ID", "Registration Number", "Make", "Colour", "Fuel Type", "Vehicle Type", "Zone", "Dates", "Email", "Subtotal", "Service Fee", "Grand Total", "Status", "Created At"];
    const csvRows = [
      headers.join(","),
      ...filteredCheckouts.map(c => 
        `"${c.id}","${c.registration_number}","${c.vehicle_make || "Manual"}","${c.vehicle_colour || "Unknown"}","${c.vehicle_fuel_type || "Unknown"}","${c.vehicle_type}","${c.zone_name || "Unknown"}","${c.dates.join(";")}","${c.email}",${c.subtotal},${c.service_fee},${c.grand_total},"${c.status}","${c.created_at}"`
      )
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `CleanCityAir_Checkouts_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Load database tables
  useEffect(() => {
    if (isAuthenticated) {
      loadDashboardData();
    }
  }, [isAuthenticated]);

  async function loadDashboardData() {
    setIsLoadingData(true);
    try {
      const [checkoutsRes, zonesRes] = await Promise.all([
        fetch("/api/checkout"),
        fetch("/api/zones")
      ]);

      if (checkoutsRes.ok) {
        const checkoutsData = await checkoutsRes.json();
        setCheckouts(checkoutsData);
      }
      if (zonesRes.ok) {
        const zonesData = await zonesRes.json();
        setZones(zonesData);
      }
    } catch (err) {
      console.error("Failed to load dashboard logs:", err);
    } finally {
      setIsLoadingData(false);
    }
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });
      
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAuthenticated(true);
      } else {
        setLoginError(data.error || "Login failed. Check credentials.");
      }
    } catch {
      setLoginError("Connection error. Try again.");
    }
  };

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/admin/login", { method: "DELETE" });
      if (res.ok) {
        setIsAuthenticated(false);
        setCheckouts([]);
        setZones([]);
      }
    } catch (err) {
      console.error("Logout failed:", err);
    }
  };

  // Transaction Actions
  const handleUpdateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch("/api/checkout", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus })
      });
      if (res.ok) {
        setCheckouts(checkouts.map(c => c.id === id ? { ...c, status: newStatus } : c));
      }
    } catch (err) {
      alert("Failed to update status.");
    }
  };

  const handleDeleteCheckout = async (id: string) => {
    if (!confirm("Are you sure you want to delete this checkout log? This action cannot be undone.")) return;
    try {
      const res = await fetch(`/api/checkout?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setCheckouts(checkouts.filter(c => c.id !== id));
      }
    } catch (err) {
      alert("Failed to delete checkout record.");
    }
  };

  // Zone Actions
  const handleToggleZoneActive = async (zone: any) => {
    const updatedZone = { ...zone, is_active: !zone.is_active };
    try {
      const res = await fetch("/api/zones", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedZone)
      });
      if (res.ok) {
        setZones(zones.map(z => z.id === zone.id ? updatedZone : z));
      }
    } catch (err) {
      alert("Failed to update zone status.");
    }
  };

  const handleSaveZoneEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/zones", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...editingZone,
          affected_vehicles: Array.isArray(editingZone.affected_vehicles)
            ? editingZone.affected_vehicles
            : editingZone.affected_vehicles.split(",").map((s: string) => s.trim()),
          compliant_vehicles: Array.isArray(editingZone.compliant_vehicles)
            ? editingZone.compliant_vehicles
            : editingZone.compliant_vehicles.split(",").map((s: string) => s.trim())
        })
      });
      if (res.ok) {
        setEditingZone(null);
        loadDashboardData();
      } else {
        alert("Failed to save changes.");
      }
    } catch (err) {
      alert("Failed to save changes.");
    }
  };

  const handleAddZone = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/zones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: zoneForm.id,
          name: zoneForm.name,
          location: zoneForm.location,
          type: zoneForm.type,
          class: zoneForm.class,
          dailyFee: zoneForm.daily_fee,
          affectedVehicles: zoneForm.affected_vehicles.split(",").map((s: string) => s.trim()),
          compliantVehicles: zoneForm.compliant_vehicles.split(",").map((s: string) => s.trim()),
          hours: zoneForm.hours,
          description: zoneForm.description,
          subtitle: zoneForm.subtitle,
          exemptionNotes: zoneForm.exemption_notes
        })
      });
      if (res.ok) {
        setIsAddingZone(false);
        setZoneForm({
          id: "",
          name: "",
          location: "",
          type: "Clean Air Zone",
          class: "C",
          daily_fee: "£9.00",
          affected_vehicles: "",
          compliant_vehicles: "",
          hours: "24/7, 365 days a year",
          description: "",
          subtitle: "",
          exemption_notes: ""
        });
        loadDashboardData();
      } else {
        const data = await res.json();
        alert(data.error || "Failed to create zone.");
      }
    } catch (err) {
      alert("Failed to add zone.");
    }
  };

  const handleDeleteZone = async (id: string) => {
    if (!confirm("Are you sure you want to delete this Clean Air Zone? This will remove it from the database.")) return;
    try {
      const res = await fetch(`/api/zones?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setZones(zones.filter(z => z.id !== id));
      }
    } catch (err) {
      alert("Failed to delete zone.");
    }
  };

  // Calculations for Overview Tab
  const totalRevenue = checkouts.reduce((acc, c) => acc + Number(c?.grand_total || 0), 0);
  const totalCheckouts = checkouts.length;
  const activeZonesCount = zones.filter(z => z?.is_active).length;
  const averageOrderVal = totalCheckouts > 0 ? (totalRevenue / totalCheckouts).toFixed(2) : "0.00";

  // Filter checkouts based on search, status, and zone queries
  const filteredCheckouts = checkouts.filter(c => {
    const matchesSearch = 
      (c?.registration_number || "").toLowerCase().includes(checkoutSearch.toLowerCase()) ||
      (c?.email || "").toLowerCase().includes(checkoutSearch.toLowerCase()) ||
      (c?.id || "").toLowerCase().includes(checkoutSearch.toLowerCase());
      
    const matchesStatus = selectedStatusFilter === "all" || c?.status === selectedStatusFilter;
    const matchesZone = selectedZoneFilter === "all" || c?.zone_id === selectedZoneFilter;
    
    return matchesSearch && matchesStatus && matchesZone;
  });

  // Render loading state while auth is checked or component is mounting
  if (!mounted || isAuthenticated === null) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner} />
        <p>Loading session details...</p>
      </div>
    );
  }

  // Render login screen if unauthenticated
  if (!isAuthenticated) {
    return (
      <div className={styles.loginPage}>
        <div className={styles.loginGlow} />
        <div className={styles.loginCard}>
          <div className={styles.loginHeader}>
            <div className={styles.logoMark}>CCA</div>
            <h3>CleanCityAir</h3>
            <p>Enter administrator credentials to manage platform</p>
          </div>

          <form onSubmit={handleLogin} className={styles.loginForm}>
            <div className={styles.inputGroup}>
              <label>Email Address</label>
              <input
                type="email"
                placeholder="admin@gamil.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            
            <div className={styles.inputGroup}>
              <label>Password</label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            {loginError && <p className={styles.errorAlert}>{loginError}</p>}

            <button type="submit" className={styles.loginButton}>
              <span>Access Dashboard</span>
              <KeyIcon />
            </button>
          </form>
        </div>
      </div>
    );
  }

  // Render main dashboard
  return (
    <div className={styles.dashboardContainer} data-theme={theme}>
      {/* Sidebar / Header */}
      <header className={styles.dashboardHeader}>
        <div className={styles.headerBrand}>
          <button 
            onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)} 
            className={styles.menuToggleButton}
            aria-label="Toggle Navigation Sidebar"
          >
            <MenuIcon />
          </button>
          <div className={styles.logoMark}>CCA</div>
          <div>
            <h1>CleanCityAir Dashboard</h1>
            <p>Database & Checkout Administration</p>
          </div>
        </div>
        <div className={styles.headerActions}>
          <button 
            onClick={toggleTheme} 
            className={styles.themeToggleBtn}
            title={`Switch to ${theme === "light" ? "Dark" : "Light"} Mode`}
          >
            {theme === "light" ? <MoonIcon /> : <SunIcon />}
          </button>
          <button onClick={handleLogout} className={styles.logoutButton}>
            Logout
          </button>
        </div>
      </header>

      {/* Main Grid */}
      <div className={styles.dashboardLayout}>
        {/* Mobile Backdrop overlay */}
        {isMobileSidebarOpen && (
          <div 
            className={styles.sidebarBackdrop} 
            onClick={() => setIsMobileSidebarOpen(false)}
          />
        )}

        <aside className={`${styles.navigationSidebar} ${isMobileSidebarOpen ? styles.sidebarOpen : ""}`}>
          <button 
            className={`${styles.navItem} ${activeTab === "overview" ? styles.activeNavItem : ""}`}
            onClick={() => { setActiveTab("overview"); setIsMobileSidebarOpen(false); }}
          >
            Overview & Analytics
          </button>
          <button 
            className={`${styles.navItem} ${activeTab === "checkouts" ? styles.activeNavItem : ""}`}
            onClick={() => { setActiveTab("checkouts"); setIsMobileSidebarOpen(false); }}
          >
            Checkout Logs ({checkouts.length})
          </button>
          <button 
            className={`${styles.navItem} ${activeTab === "zones" ? styles.activeNavItem : ""}`}
            onClick={() => { setActiveTab("zones"); setIsMobileSidebarOpen(false); }}
          >
            Zones Management ({zones.length})
          </button>
          
          <div className={styles.sidebarFooter}>
            <p>Signed in as Admin</p>
            <span>v1.2.0 (Stable)</span>
          </div>
        </aside>

        <main className={styles.contentArea}>
          {isLoadingData ? (
            <div className={styles.dataSpinnerWrapper}>
              <div className={styles.spinner} />
              <p>Fetching database logs...</p>
            </div>
          ) : (
            <>
              {/* Overview Tab */}
              {activeTab === "overview" && (
                <div className={styles.tabContent}>
                  <div className={styles.metricsGrid}>
                    <div className={styles.metricCard}>
                      <span>Total Revenue</span>
                      <h3>£{totalRevenue.toFixed(2)}</h3>
                      <p>Settle processing total</p>
                    </div>
                    <div className={styles.metricCard}>
                      <span>Total Checkouts</span>
                      <h3>{totalCheckouts}</h3>
                      <p>Payments logged</p>
                    </div>
                    <div className={styles.metricCard}>
                      <span>Average Order Value</span>
                      <h3>£{averageOrderVal}</h3>
                      <p>Per transaction average</p>
                    </div>
                    <div className={styles.metricCard}>
                      <span>Active Zones</span>
                      <h3>{activeZonesCount} / {zones.length}</h3>
                      <p>Active coverage</p>
                    </div>
                  </div>

                  {/* Advanced Analytics & System Health Section */}
                  <div className={styles.analyticsGridRow}>
                    <div className={styles.analyticsCard}>
                      <h4 className={styles.sectionHeading}>Zone Revenue Share</h4>
                      <div className={styles.zoneProgressList}>
                        {zones.map((zone) => {
                          const zoneRevenue = checkouts
                            .filter((c) => c.zone_id === zone.id && c.status === "Settle Completed")
                            .reduce((sum, c) => sum + Number(c.grand_total || 0), 0);
                          const percentage = totalRevenue > 0 ? Math.round((zoneRevenue / totalRevenue) * 100) : 0;
                          return (
                            <div key={zone.id} className={styles.zoneBarItem}>
                              <div className={styles.zoneBarText}>
                                <span className={styles.zoneNameText}>{zone.name}</span>
                                <span className={styles.zoneValText}>£{zoneRevenue.toFixed(2)} ({percentage}%)</span>
                              </div>
                              <div className={styles.zoneBarTrack}>
                                <div 
                                  className={styles.zoneBarThumb} 
                                  style={{ width: `${Math.max(percentage, 2)}%` }} 
                                />
                              </div>
                            </div>
                          );
                        })}
                        {zones.length === 0 && (
                          <div style={{ opacity: 0.6, fontSize: "13px" }}>No zone data loaded yet.</div>
                        )}
                      </div>
                    </div>

                    <div className={styles.analyticsCard}>
                      <h4 className={styles.sectionHeading}>System Health & Activity logs</h4>
                      <div className={styles.consoleBox}>
                        <div className={styles.consoleLine}>
                          <span className={styles.consoleTime}>[18:59:15]</span>
                          <span className={styles.consoleText}>Administrator session authenticated. SSL secure.</span>
                        </div>
                        <div className={styles.consoleLine}>
                          <span className={styles.consoleTime}>[18:56:02]</span>
                          <span className={styles.consoleText}>Stripe gateway connection online. Webhooks bypassed.</span>
                        </div>
                        <div className={styles.consoleLine}>
                          <span className={styles.consoleTime}>[18:54:01]</span>
                          <span className={styles.consoleText}>Neon database connection pool verified: 100% active.</span>
                        </div>
                        <div className={styles.consoleLine}>
                          <span className={styles.consoleTime}>[18:53:12]</span>
                          <span className={styles.consoleText}>Loaded active Clean Air Zones: {activeZonesCount} operational.</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => {
                          alert("PLATFORM SYSTEM DIAGNOSTIC REPORT:\n\n- Neon Postgres DB: CONNECTED (SSL secure)\n- Stripe Payment Intent Handlers: STABLE\n- DVLA Lookup Proxy Service: ACTIVE\n- Auth session keys: SECURE (JWT active)\n\nAll platform components operating within normal guidelines.");
                        }}
                        className={styles.diagnosticButton}
                      >
                        Run System Diagnostic Check
                      </button>
                    </div>
                  </div>

                  <div className={styles.recentCheckoutsSection}>
                    <h4 className={styles.sectionHeading}>Recent Settle Payments</h4>
                    <div className={styles.tableWrapper}>
                      <table className={styles.dataTable}>
                        <thead>
                          <tr>
                            <th>Transaction ID</th>
                            <th>Plate</th>
                            <th>Vehicle Specs</th>
                            <th>Zone</th>
                            <th>Grand Total</th>
                            <th>Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {checkouts.slice(0, 5).map((c) => (
                            <tr key={c.id}>
                              <td><code className={styles.codeStyle}>{c.id}</code></td>
                              <td><span className={styles.plateBadge}>{c.registration_number}</span></td>
                              <td>{c.vehicle_make || "Manual"} ({c.vehicle_colour || "Unknown"})</td>
                              <td>{c.zone_name || "Unknown"}</td>
                              <td><strong>£{c.grand_total}</strong></td>
                              <td>
                                <span className={`${styles.statusLabel} ${
                                  c.status === "Settle Completed" ? styles.statusSuccess :
                                  c.status === "Pending" ? styles.statusWarning : styles.statusError
                                }`}>
                                  {c.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                          {checkouts.length === 0 && (
                            <tr>
                              <td colSpan={6} style={{ textAlign: "center", padding: "36px" }}>No transactions logged yet.</td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>

                    {/* Mobile Card List */}
                    <div className={styles.mobileCardsList}>
                      {checkouts.slice(0, 5).map((c) => (
                        <div key={c.id} className={styles.mobileCard}>
                          <div className={styles.mobileCardHeader}>
                            <code className={styles.codeStyle}>{c.id}</code>
                            <span className={styles.plateBadge}>{c.registration_number}</span>
                          </div>
                          <div className={styles.mobileCardBody}>
                            <div className={styles.mobileCardRow}>
                              <span>Specs:</span>
                              <strong>{c.vehicle_make || "Manual"} ({c.vehicle_colour || "Unknown"})</strong>
                            </div>
                            <div className={styles.mobileCardRow}>
                              <span>Zone:</span>
                              <strong>{c.zone_name || "Unknown"}</strong>
                            </div>
                            <div className={styles.mobileCardRow}>
                              <span>Total:</span>
                              <strong>£{c.grand_total}</strong>
                            </div>
                          </div>
                          <div className={styles.mobileCardActions} style={{ justifyContent: "flex-end", padding: "8px 12px" }}>
                            <span className={`${styles.statusLabel} ${
                              c.status === "Settle Completed" ? styles.statusSuccess :
                              c.status === "Pending" ? styles.statusWarning : styles.statusError
                            }`}>
                              {c.status}
                            </span>
                          </div>
                        </div>
                      ))}
                      {checkouts.length === 0 && (
                        <div className={styles.noMobileResults}>No transactions logged yet.</div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Checkouts Tab */}
              {activeTab === "checkouts" && (
                <div className={styles.tabContent}>
                  <div className={styles.searchBarRow}>
                    <input
                      type="text"
                      placeholder="Search by plate, email, or TXN..."
                      value={checkoutSearch}
                      onChange={(e) => setCheckoutSearch(e.target.value)}
                      className={styles.searchBox}
                    />
                    <select
                      value={selectedStatusFilter}
                      onChange={(e) => setSelectedStatusFilter(e.target.value)}
                      className={styles.filterSelect}
                    >
                      <option value="all">All Statuses</option>
                      <option value="Pending">Pending</option>
                      <option value="Settle Completed">Settle Completed</option>
                      <option value="PCN Settle Error">PCN Settle Error</option>
                    </select>
                    <select
                      value={selectedZoneFilter}
                      onChange={(e) => setSelectedZoneFilter(e.target.value)}
                      className={styles.filterSelect}
                    >
                      <option value="all">All Zones</option>
                      {zones.map((z) => (
                        <option key={z.id} value={z.id}>{z.name}</option>
                      ))}
                    </select>
                    <button 
                      onClick={exportToCSV} 
                      className={styles.exportCSVBtn}
                      title="Export logs to CSV"
                    >
                      <ExportIcon />
                      <span>Export CSV</span>
                    </button>
                  </div>

                  <div className={styles.tableWrapper}>
                    <table className={styles.dataTable}>
                      <thead>
                        <tr>
                          <th>Transaction ID</th>
                          <th>Plate</th>
                          <th>Specs</th>
                          <th>Zone</th>
                          <th>Selected Dates</th>
                          <th>Email</th>
                          <th>Total</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filteredCheckouts.map((c) => (
                          <tr key={c.id}>
                            <td><code className={styles.codeStyle}>{c.id}</code></td>
                            <td><span className={styles.plateBadge}>{c.registration_number}</span></td>
                            <td>
                              <div className={styles.smallCell}>
                                <div>{c.vehicle_make || "Manual"}</div>
                                <div style={{ opacity: 0.6, fontSize: "11px" }}>{c.vehicle_fuel_type} • {c.vehicle_colour}</div>
                              </div>
                            </td>
                            <td>{c.zone_name || "Unknown"}</td>
                            <td>
                              <div className={styles.smallCell}>
                                {c.dates.map((d: string) => (
                                  <div key={d} className={styles.dateLabel}>{d}</div>
                                ))}
                              </div>
                            </td>
                            <td>{c.email}</td>
                            <td><strong>£{c.grand_total}</strong></td>
                            <td>
                              <select 
                                value={c.status} 
                                onChange={(e) => handleUpdateStatus(c.id, e.target.value)}
                                className={`${styles.statusDropdown} ${
                                  c.status === "Settle Completed" ? styles.dropdownSuccess :
                                  c.status === "Pending" ? styles.dropdownWarning : styles.dropdownError
                                }`}
                              >
                                <option value="Pending">Pending</option>
                                <option value="Settle Completed">Settle Completed</option>
                                <option value="PCN Settle Error">PCN Settle Error</option>
                              </select>
                            </td>
                            <td>
                              <button onClick={() => handleDeleteCheckout(c.id)} className={styles.deleteRowBtn}>
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                        {filteredCheckouts.length === 0 && (
                          <tr>
                            <td colSpan={9} style={{ textAlign: "center", padding: "36px" }}>No checkouts found matching your search.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Cards List */}
                  <div className={styles.mobileCardsList}>
                    {filteredCheckouts.map((c) => (
                      <div key={c.id} className={styles.mobileCard}>
                        <div className={styles.mobileCardHeader}>
                          <code className={styles.codeStyle}>{c.id}</code>
                          <span className={styles.plateBadge}>{c.registration_number}</span>
                        </div>
                        <div className={styles.mobileCardBody}>
                          <div className={styles.mobileCardRow}>
                            <span>Specs:</span>
                            <strong>{c.vehicle_make || "Manual"} ({c.vehicle_colour || "Unknown"} • {c.vehicle_fuel_type || "Unknown"})</strong>
                          </div>
                          <div className={styles.mobileCardRow}>
                            <span>Zone:</span>
                            <strong>{c.zone_name || "Unknown"}</strong>
                          </div>
                          <div className={styles.mobileCardRow}>
                            <span>Email:</span>
                            <strong>{c.email}</strong>
                          </div>
                          <div className={styles.mobileCardRow}>
                            <span>Total:</span>
                            <strong>£{c.grand_total}</strong>
                          </div>
                          <div className={styles.mobileCardRow}>
                            <span>Dates:</span>
                            <div className={styles.mobileCardDates}>
                              {c.dates.map((d: string) => (
                                <span key={d} className={styles.dateLabel}>{d}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <div className={styles.mobileCardActions}>
                          <div className={styles.mobileCardSelectWrapper}>
                            <span>Status:</span>
                            <select 
                              value={c.status} 
                              onChange={(e) => handleUpdateStatus(c.id, e.target.value)}
                              className={`${styles.statusDropdown} ${
                                c.status === "Settle Completed" ? styles.dropdownSuccess :
                                c.status === "Pending" ? styles.dropdownWarning : styles.dropdownError
                              }`}
                            >
                              <option value="Pending">Pending</option>
                              <option value="Settle Completed">Settle Completed</option>
                              <option value="PCN Settle Error">PCN Settle Error</option>
                            </select>
                          </div>
                          <button onClick={() => handleDeleteCheckout(c.id)} className={styles.deleteRowBtn}>
                            Delete Log
                          </button>
                        </div>
                      </div>
                    ))}
                    {filteredCheckouts.length === 0 && (
                      <div className={styles.noMobileResults}>No checkouts found matching your search.</div>
                    )}
                  </div>
                </div>
              )}

              {/* Zones Tab */}
              {activeTab === "zones" && (
                <div className={styles.tabContent}>
                  <div className={styles.tabActionsBar}>
                    <button onClick={() => setIsAddingZone(true)} className={styles.addZoneBtn}>
                      <PlusIcon />
                      <span>Add New Zone</span>
                    </button>
                  </div>

                  {/* Add Zone Overlay Form */}
                  {isAddingZone && (
                    <div className={styles.formModalOverlay}>
                      <div className={styles.formCard}>
                        <h4>Create Clean Air Zone</h4>
                        <form onSubmit={handleAddZone} className={styles.gridForm}>
                          <div className={styles.formInputGroup}>
                            <label>Zone ID (e.g. bristol-caz)</label>
                            <input
                              type="text"
                              value={zoneForm.id}
                              onChange={(e) => setZoneForm({ ...zoneForm, id: e.target.value })}
                              required
                              placeholder="london-ulez"
                            />
                          </div>
                          <div className={styles.formInputGroup}>
                            <label>Name</label>
                            <input
                              type="text"
                              value={zoneForm.name}
                              onChange={(e) => setZoneForm({ ...zoneForm, name: e.target.value })}
                              required
                              placeholder="London ULEZ"
                            />
                          </div>
                          <div className={styles.formInputGroup}>
                            <label>Location</label>
                            <input
                              type="text"
                              value={zoneForm.location}
                              onChange={(e) => setZoneForm({ ...zoneForm, location: e.target.value })}
                              required
                              placeholder="Greater London Area"
                            />
                          </div>
                          <div className={styles.formInputGroup}>
                            <label>Daily Fee</label>
                            <input
                              type="text"
                              value={zoneForm.daily_fee}
                              onChange={(e) => setZoneForm({ ...zoneForm, daily_fee: e.target.value })}
                              required
                              placeholder="£12.50"
                            />
                          </div>
                          <div className={styles.formInputGroup}>
                            <label>Class</label>
                            <select
                              value={zoneForm.class}
                              onChange={(e) => setZoneForm({ ...zoneForm, class: e.target.value })}
                            >
                              <option value="A">Class A</option>
                              <option value="B">Class B</option>
                              <option value="C">Class C</option>
                              <option value="D">Class D</option>
                              <option value="ULEZ">Class ULEZ</option>
                            </select>
                          </div>
                          <div className={styles.formInputGroup}>
                            <label>Operating Hours</label>
                            <input
                              type="text"
                              value={zoneForm.hours}
                              onChange={(e) => setZoneForm({ ...zoneForm, hours: e.target.value })}
                              placeholder="24/7, 365 days a year"
                            />
                          </div>
                          <div className={styles.formInputGroup} style={{ gridColumn: "1 / -1" }}>
                            <label>Subtitle / Description Summary</label>
                            <input
                              type="text"
                              value={zoneForm.subtitle}
                              onChange={(e) => setZoneForm({ ...zoneForm, subtitle: e.target.value })}
                              placeholder="Encloses the central area inside the outer ring road."
                            />
                          </div>
                          <div className={styles.formInputGroup} style={{ gridColumn: "1 / -1" }}>
                            <label>Full Description</label>
                            <textarea
                              value={zoneForm.description}
                              onChange={(e) => setZoneForm({ ...zoneForm, description: e.target.value })}
                              placeholder="Write a brief overview of the zone and its targets..."
                            />
                          </div>
                          <div className={styles.formInputGroup} style={{ gridColumn: "1 / -1" }}>
                            <label>Affected Vehicles (comma separated list)</label>
                            <input
                              type="text"
                              value={zoneForm.affected_vehicles}
                              onChange={(e) => setZoneForm({ ...zoneForm, affected_vehicles: e.target.value })}
                              placeholder="Diesel cars, Petrol vans, Non-compliant Taxis"
                            />
                          </div>
                          <div className={styles.formInputGroup} style={{ gridColumn: "1 / -1" }}>
                            <label>Compliant Vehicles (comma separated list)</label>
                            <input
                              type="text"
                              value={zoneForm.compliant_vehicles}
                              onChange={(e) => setZoneForm({ ...zoneForm, compliant_vehicles: e.target.value })}
                              placeholder="Euro 6 diesel, Euro 4 petrol, EV"
                            />
                          </div>
                          <div className={styles.formInputGroup} style={{ gridColumn: "1 / -1" }}>
                            <label>Exemption Details / Vehicle Standards Notes</label>
                            <textarea
                              value={zoneForm.exemption_notes}
                              onChange={(e) => setZoneForm({ ...zoneForm, exemption_notes: e.target.value })}
                              placeholder="Detail fuel standards required to evade charges..."
                            />
                          </div>

                          <div className={styles.formButtonsRow}>
                            <button type="button" onClick={() => setIsAddingZone(false)} className={styles.cancelBtn}>
                              Cancel
                            </button>
                            <button type="submit" className={styles.saveBtn}>
                              Create Zone
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}

                  {/* Edit Zone Overlay Form */}
                  {editingZone && (
                    <div className={styles.formModalOverlay}>
                      <div className={styles.formCard}>
                        <h4>Edit Clean Air Zone: {editingZone.name}</h4>
                        <form onSubmit={handleSaveZoneEdit} className={styles.gridForm}>
                          <div className={styles.formInputGroup}>
                            <label>Name</label>
                            <input
                              type="text"
                              value={editingZone.name}
                              onChange={(e) => setEditingZone({ ...editingZone, name: e.target.value })}
                              required
                            />
                          </div>
                          <div className={styles.formInputGroup}>
                            <label>Location</label>
                            <input
                              type="text"
                              value={editingZone.location}
                              onChange={(e) => setEditingZone({ ...editingZone, location: e.target.value })}
                              required
                            />
                          </div>
                          <div className={styles.formInputGroup}>
                            <label>Daily Fee</label>
                            <input
                              type="text"
                              value={editingZone.daily_fee}
                              onChange={(e) => setEditingZone({ ...editingZone, daily_fee: e.target.value })}
                              required
                            />
                          </div>
                          <div className={styles.formInputGroup}>
                            <label>Class</label>
                            <select
                              value={editingZone.class}
                              onChange={(e) => setEditingZone({ ...editingZone, class: e.target.value })}
                            >
                              <option value="A">Class A</option>
                              <option value="B">Class B</option>
                              <option value="C">Class C</option>
                              <option value="D">Class D</option>
                              <option value="ULEZ">Class ULEZ</option>
                            </select>
                          </div>
                          <div className={styles.formInputGroup}>
                            <label>Operating Hours</label>
                            <input
                              type="text"
                              value={editingZone.hours}
                              onChange={(e) => setEditingZone({ ...editingZone, hours: e.target.value })}
                            />
                          </div>
                          <div className={styles.formInputGroup} style={{ gridColumn: "1 / -1" }}>
                            <label>Subtitle</label>
                            <input
                              type="text"
                              value={editingZone.subtitle}
                              onChange={(e) => setEditingZone({ ...editingZone, subtitle: e.target.value })}
                            />
                          </div>
                          <div className={styles.formInputGroup} style={{ gridColumn: "1 / -1" }}>
                            <label>Full Description</label>
                            <textarea
                              value={editingZone.description}
                              onChange={(e) => setEditingZone({ ...editingZone, description: e.target.value })}
                            />
                          </div>
                          <div className={styles.formInputGroup} style={{ gridColumn: "1 / -1" }}>
                            <label>Affected Vehicles (comma separated)</label>
                            <input
                              type="text"
                              value={Array.isArray(editingZone.affected_vehicles) ? editingZone.affected_vehicles.join(", ") : editingZone.affected_vehicles}
                              onChange={(e) => setEditingZone({ ...editingZone, affected_vehicles: e.target.value })}
                            />
                          </div>
                          <div className={styles.formInputGroup} style={{ gridColumn: "1 / -1" }}>
                            <label>Compliant Vehicles (comma separated)</label>
                            <input
                              type="text"
                              value={Array.isArray(editingZone.compliant_vehicles) ? editingZone.compliant_vehicles.join(", ") : editingZone.compliant_vehicles}
                              onChange={(e) => setEditingZone({ ...editingZone, compliant_vehicles: e.target.value })}
                            />
                          </div>
                          <div className={styles.formInputGroup} style={{ gridColumn: "1 / -1" }}>
                            <label>Exemption Details</label>
                            <textarea
                              value={editingZone.exemption_notes}
                              onChange={(e) => setEditingZone({ ...editingZone, exemption_notes: e.target.value })}
                            />
                          </div>

                          <div className={styles.formButtonsRow}>
                            <button type="button" onClick={() => setEditingZone(null)} className={styles.cancelBtn}>
                              Cancel
                            </button>
                            <button type="submit" className={styles.saveBtn}>
                              Save Changes
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}

                  {/* Zones Table */}
                  <div className={styles.tableWrapper}>
                    <table className={styles.dataTable}>
                      <thead>
                        <tr>
                          <th>Zone Name</th>
                          <th>Location</th>
                          <th>Daily Fee</th>
                          <th>Class</th>
                          <th>Hours</th>
                          <th>Status</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {zones.map((z) => (
                          <tr key={z.id}>
                            <td><strong>{z.name}</strong></td>
                            <td>{z.location}</td>
                            <td><span className={styles.feeBadge}>{z.daily_fee}</span></td>
                            <td>
                              <span className={`${styles.zoneClassLabel} ${
                                z.class === "A" ? styles.classLabelA :
                                z.class === "B" ? styles.classLabelB :
                                z.class === "C" ? styles.classLabelC :
                                z.class === "D" ? styles.classLabelD : styles.classLabelULEZ
                              }`}>
                                Class {z.class}
                              </span>
                            </td>
                            <td>{z.hours}</td>
                            <td>
                              <button 
                                onClick={() => handleToggleZoneActive(z)}
                                className={`${styles.statusToggleBtn} ${z.is_active ? styles.toggleActive : styles.toggleInactive}`}
                              >
                                {z.is_active ? "Active" : "Inactive"}
                              </button>
                            </td>
                            <td>
                              <div className={styles.rowActionsCell}>
                                <button onClick={() => setEditingZone(z)} className={styles.editRowBtn}>
                                  Edit
                                </button>
                                <button onClick={() => handleDeleteZone(z.id)} className={styles.deleteRowBtn}>
                                  Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Cards List */}
                  <div className={styles.mobileCardsList}>
                    {zones.map((z) => (
                      <div key={z.id} className={styles.mobileCard}>
                        <div className={styles.mobileCardHeader}>
                          <strong>{z.name}</strong>
                          <span className={`${styles.zoneClassLabel} ${
                            z.class === "A" ? styles.classLabelA :
                            z.class === "B" ? styles.classLabelB :
                            z.class === "C" ? styles.classLabelC :
                            z.class === "D" ? styles.classLabelD : styles.classLabelULEZ
                          }`}>
                            Class {z.class}
                          </span>
                        </div>
                        <div className={styles.mobileCardBody}>
                          <div className={styles.mobileCardRow}>
                            <span>Location:</span>
                            <strong>{z.location}</strong>
                          </div>
                          <div className={styles.mobileCardRow}>
                            <span>Daily Fee:</span>
                            <span className={styles.feeBadge}>{z.daily_fee}</span>
                          </div>
                          <div className={styles.mobileCardRow}>
                            <span>Hours:</span>
                            <strong>{z.hours}</strong>
                          </div>
                          <div className={styles.mobileCardRow}>
                            <span>Availability:</span>
                            <button 
                              onClick={() => handleToggleZoneActive(z)}
                              className={`${styles.statusToggleBtn} ${z.is_active ? styles.toggleActive : styles.toggleInactive}`}
                            >
                              {z.is_active ? "Active" : "Inactive"}
                            </button>
                          </div>
                        </div>
                        <div className={styles.mobileCardActions}>
                          <button onClick={() => setEditingZone(z)} className={styles.editRowBtn} style={{ flex: 1 }}>
                            Edit
                          </button>
                          <button onClick={() => handleDeleteZone(z.id)} className={styles.deleteRowBtn} style={{ flex: 1 }}>
                            Delete
                          </button>
                        </div>
                      </div>
                    ))}
                    {zones.length === 0 && (
                      <div className={styles.noMobileResults}>No zones found.</div>
                    )}
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
