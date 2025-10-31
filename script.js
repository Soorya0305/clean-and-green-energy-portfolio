const pages = {
    home: `
        <div class="hero">
            <h1 class="hero-title">Clean & Green Energy Portfolio</h1>
            <p class="hero-subtitle">
                Pioneering sustainable power generation through innovative technologies.
                Explore three transformative energy systems shaping our clean energy future.
            </p>
            <p style="color: #00d4ff; font-size: 1.1rem; margin-top: 1.5rem; font-weight: 600;">
                Portfolio by Soorya K
            </p>
        </div>
        
        <div class="card-grid">
            <div class="energy-card" onclick="loadPage('solar')">
                <svg class="card-icon" viewBox="0 0 64 64" fill="none">
                    <circle cx="32" cy="32" r="12" fill="#FDB44B"/>
                    <path d="M32 8v8M32 48v8M8 32h8M48 32h8M14.5 14.5l5.7 5.7M43.8 43.8l5.7 5.7M14.5 49.5l5.7-5.7M43.8 20.2l5.7-5.7" stroke="#FDB44B" stroke-width="3" stroke-linecap="round"/>
                </svg>
                <h2 class="card-title">Rooftop Solar PV</h2>
                <p class="card-description">
                    5 kW residential system with battery storage and grid integration for sustainable home energy.
                </p>
                <button class="card-button">
                    Learn More
                    <span>→</span>
                </button>
            </div>
            
            <div class="energy-card" onclick="loadPage('tidal')">
                <svg class="card-icon" viewBox="0 0 64 64" fill="none">
                    <path d="M8 32c4-8 12-8 16 0s12 8 16 0 12-8 16 0" stroke="#4FC3F7" stroke-width="3" fill="none"/>
                    <path d="M8 42c4-8 12-8 16 0s12 8 16 0 12-8 16 0" stroke="#4FC3F7" stroke-width="3" fill="none"/>
                </svg>
                <h2 class="card-title">Tidal Power Plant</h2>
                <p class="card-description">
                    Coastal village microgrid harnessing predictable tidal energy for reliable electricity.
                </p>
                <button class="card-button">
                    Learn More
                    <span>→</span>
                </button>
            </div>
            
            <div class="energy-card" onclick="loadPage('biogas')">
                <svg class="card-icon" viewBox="0 0 64 64" fill="none">
                    <ellipse cx="32" cy="40" rx="16" ry="10" fill="#66BB6A"/>
                    <rect x="20" y="16" width="24" height="18" rx="4" fill="#81C784"/>
                </svg>
                <h2 class="card-title">Biogas System</h2>
                <p class="card-description">
                    Dairy farm waste-to-energy solution converting manure into power and fertilizer.
                </p>
                <button class="card-button">
                    Learn More
                    <span>→</span>
                </button>
            </div>
        </div>
    `,
    
    solar: `
        <div class="content-section">
            <h1 class="section-header">
                <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor">
                    <circle cx="12" cy="12" r="5" fill="#FDB44B"/>
                    <path d="M12 1v6m0 6v6m11-11h-6m-6 0H1m18.4-6.4l-4.2 4.2m-6.4 6.4l-4.2 4.2m16.8 0l-4.2-4.2m-6.4-6.4l-4.2-4.2" stroke="#FDB44B" stroke-width="2"/>
                </svg>
                5 kW Rooftop Solar PV System
            </h1>
            
            <div style="background: linear-gradient(135deg, #fbbf24 0%, #f97316 100%); height: 280px; border-radius: 16px; display: flex; align-items: center; justify-content: center; margin: 2rem 0; box-shadow: 0 8px 24px rgba(251,191,36,0.3);">
                <div style="text-align: center; color: white;">
                    <svg viewBox="0 0 120 120" width="120" height="120" fill="none" stroke="white" stroke-width="2">
                        <circle cx="60" cy="60" r="20" fill="rgba(255,255,255,0.3)"/>
                        <path d="M60 20v15M60 85v15M20 60h15M85 60h15M30 30l10 10M80 80l10 10M30 90l10-10M80 40l10-10" stroke-width="3" stroke-linecap="round"/>
                        <rect x="30" y="75" width="60" height="35" rx="3" fill="rgba(255,255,255,0.2)"/>
                        <line x1="45" y1="75" x2="45" y2="110" stroke-width="1.5"/>
                        <line x1="60" y1="75" x2="60" y2="110" stroke-width="1.5"/>
                        <line x1="75" y1="75" x2="75" y2="110" stroke-width="1.5"/>
                    </svg>
                    <h3 style="margin-top: 1rem; font-size: 1.3rem;">Solar PV System Architecture</h3>
                </div>
            </div>
            
            <div class="diagram-container">
                <div class="diagram-title">System Block Diagram</div>
                <div class="diagram-flow">
                    <div class="diagram-box">
                        <div class="diagram-box-title">Solar Panels</div>
                        <div class="diagram-box-subtitle">5 kW PV Array</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box">
                        <div class="diagram-box-title">MPPT Controller</div>
                        <div class="diagram-box-subtitle">DC Optimization</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box">
                        <div class="diagram-box-title">Battery Storage</div>
                        <div class="diagram-box-subtitle">5-10 kWh</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box">
                        <div class="diagram-box-title">Inverter</div>
                        <div class="diagram-box-subtitle">DC to AC</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box">
                        <div class="diagram-box-title">Grid & Loads</div>
                        <div class="diagram-box-subtitle">Home Use</div>
                    </div>
                </div>
            </div>
            
            <div style="margin: 2rem 0;"></div>
            
            <div class="diagram-container" style="background: linear-gradient(145deg, rgba(253,180,75,0.1), rgba(102,126,234,0.05));">
                <div class="diagram-title">Energy Flow Diagram</div>
                <div class="diagram-flow">
                    <div class="diagram-box" style="background: linear-gradient(135deg, #fbbf24, #f59e0b);">
                        <div class="diagram-box-title">Sunlight</div>
                        <div class="diagram-box-subtitle">Solar Irradiance</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box" style="background: linear-gradient(135deg, #fb923c, #f97316);">
                        <div class="diagram-box-title">DC Power</div>
                        <div class="diagram-box-subtitle">PV Generation</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box" style="background: linear-gradient(135deg, #34d399, #10b981);">
                        <div class="diagram-box-title">Optimized DC</div>
                        <div class="diagram-box-subtitle">MPPT Output</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box" style="background: linear-gradient(135deg, #60a5fa, #3b82f6);">
                        <div class="diagram-box-title">Storage/Conversion</div>
                        <div class="diagram-box-subtitle">Battery/Inverter</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box" style="background: linear-gradient(135deg, #a78bfa, #8b5cf6);">
                        <div class="diagram-box-title">AC Power</div>
                        <div class="diagram-box-subtitle">Household Use</div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 3rem;"></div>
            
            <div class="info-box">
                <h3>Source of Energy</h3>
                <img src="https://via.placeholder.com/1200x300/fbbf24/ffffff?text=SOLAR+RADIATION+%E2%86%92+PHOTOVOLTAIC+CELLS+%E2%86%92+DC+ELECTRICITY" alt="Solar Energy Source" style="width: 100%; height: auto; border-radius: 12px; margin: 1rem 0; box-shadow: 0 4px 12px rgba(251,191,36,0.3);">
                <p>The rooftop solar photovoltaic (PV) system derives its energy from solar radiation — the sunlight that reaches the Earth's surface. Photovoltaic cells in solar panels convert sunlight directly into electricity using the photovoltaic effect. The availability of solar energy depends on factors such as geographic location, daily and seasonal sun hours, shading, tilt angle, and module orientation. In a residential context, rooftop PV panels are mounted on south-facing (in the northern hemisphere) or north-facing (in the southern hemisphere) roofs at an angle close to the site's latitude to maximize energy capture. The 5 kW capacity system typically produces 18–22 kWh of electricity per day under average Indian conditions (4–5 peak sun hours per day).</p>
            </div>
            
            <div style="margin: 2.5rem 0;"></div>
            
            <div style="background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%); height: 280px; border-radius: 16px; display: flex; align-items: center; justify-content: center; margin: 2rem 0; box-shadow: 0 8px 24px rgba(59,130,246,0.3);">
                <div style="text-align: center; color: white;">
                    <svg viewBox="0 0 120 120" width="120" height="120" fill="none" stroke="white" stroke-width="2.5">
                        <rect x="20" y="30" width="80" height="60" rx="4" fill="rgba(255,255,255,0.15)"/>
                        <rect x="30" y="40" width="25" height="40" rx="2" fill="rgba(255,255,255,0.25)"/>
                        <rect x="65" y="40" width="25" height="40" rx="2" fill="rgba(255,255,255,0.25)"/>
                        <line x1="45" y1="60" x2="55" y2="60" stroke-width="3"/>
                        <line x1="65" y1="60" x2="75" y2="60" stroke-width="3"/>
                        <circle cx="50" cy="25" r="3" fill="white"/>
                        <circle cx="70" cy="25" r="3" fill="white"/>
                    </svg>
                    <h3 style="margin-top: 1rem; font-size: 1.3rem;">Battery & Inverter System</h3>
                </div>
            </div>
            
            <div class="info-box">
                <h3>Conversion Process</h3>
                <p>Sunlight incident on the PV modules generates direct current (DC) electricity. This DC power flows to a Maximum Power Point Tracking (MPPT) charge controller that optimizes energy extraction from the panels even when irradiance varies. The controlled DC energy is then either sent to a battery bank for storage or directed to a grid-tied inverter. The inverter converts DC into alternating current (AC), synchronizes with the utility grid, and supplies conditioned power to household loads. During periods of low sunlight, the system automatically draws energy from the batteries, and when both solar and battery energy are insufficient, it imports power from the grid. Safety devices such as DC/AC isolators, surge protectors, fuses, and grounding systems ensure protection and reliability.</p>
            </div>
            
            <div style="margin: 2.5rem 0;"></div>
            
            <div class="info-box">
                <h3>Output / Utilization</h3>
                <p>The primary output is AC electricity suitable for domestic use — powering lights, fans, appliances, and electronics. The system can feed excess electricity back to the utility grid through net metering, offsetting the user's electricity bill. Stored energy in the batteries ensures power availability during grid outages or at night. The system delivers reliable, clean, and renewable energy while reducing dependency on conventional grid supply. Continuous monitoring through inverter displays or smart apps allows users to track daily generation, consumption, and savings.</p>
            </div>
            
            <div style="margin: 2.5rem 0;"></div>
            
            <div class="info-box">
                <h3>Real-World Application Relevance</h3>
                <p>A 5 kW rooftop solar PV system with battery and grid connection is highly suitable for urban and suburban homes, schools, small clinics, and offices. It reduces monthly electricity costs, provides backup during power cuts, and contributes to lowering greenhouse gas emissions. By using locally available renewable energy, households become more energy independent and resilient against rising electricity tariffs. On a larger scale, widespread adoption of residential PV systems supports distributed generation, relieves stress on the national grid, and aligns with sustainability and carbon-neutral goals.</p>
            </div>
            
            <div style="margin: 3rem 0;"></div>
            
            <div class="content-section" style="background: linear-gradient(145deg, rgba(253,180,75,0.1), rgba(0,212,255,0.05));">
                <h2 style="color: #FDB44B; font-size: 1.8rem; margin-bottom: 1.5rem;">Frequently Asked Questions</h2>
                
                <div class="info-box" style="margin-bottom: 1.5rem;">
                    <h3 style="color: #00d4ff;">Q1: What is the photovoltaic effect and how does it enable solar energy conversion?</h3>
                    <p>The photovoltaic effect is a quantum mechanical phenomenon where photons from sunlight strike semiconductor materials (typically silicon), transferring energy to electrons and creating electron-hole pairs. This generates a potential difference across p-n junctions, producing direct current. The efficiency depends on bandgap energy, material purity, and anti-reflective coatings.</p>
                </div>
                
                <div class="info-box" style="margin-bottom: 1.5rem;">
                    <h3 style="color: #00d4ff;">Q2: Why is MPPT crucial in PV systems, and how does it optimize power extraction?</h3>
                    <p>Maximum Power Point Tracking (MPPT) continuously adjusts the electrical operating point of the modules to extract maximum power under varying irradiance and temperature. It uses algorithms (perturb & observe, incremental conductance) to track the voltage-current curve's peak power point, improving efficiency by 15-30% compared to non-MPPT systems.</p>
                </div>
                
                <div class="info-box" style="margin-bottom: 1.5rem;">
                    <h3 style="color: #00d4ff;">Q3: What are the key differences between on-grid, off-grid, and hybrid solar systems?</h3>
                    <p>On-grid systems synchronize with utility grid without batteries, using net metering. Off-grid systems operate independently with battery storage, suited for remote areas. Hybrid systems combine both: battery backup with grid connection, offering resilience during outages while benefiting from grid export during surplus generation.</p>
                </div>
                
                <div class="info-box" style="margin-bottom: 1.5rem;">
                    <h3 style="color: #00d4ff;">Q4: How do temperature and irradiance affect PV module performance?</h3>
                    <p>Higher cell temperatures reduce open-circuit voltage and efficiency (typically -0.4 to -0.5%/°C). Irradiance directly affects current output linearly. Standard Test Conditions (STC) use 1000 W/m², 25°C, AM1.5 spectrum. Real-world performance factors include angle of incidence, spectral distribution, and soiling losses.</p>
                </div>
                
                <div class="info-box">
                    <h3 style="color: #00d4ff;">Q5: What battery technologies are suitable for residential solar storage and why?</h3>
                    <p>Lithium-ion batteries (LiFePO₄, NMC) offer high energy density (150-200 Wh/kg), long cycle life (3000-6000 cycles), and 90-95% round-trip efficiency. Lead-acid (AGM, gel) are cheaper but have lower cycle life (500-1000 cycles) and efficiency (70-85%). Flow batteries and solid-state technologies are emerging for longer duration storage.</p>
                </div>
            </div>
        </div>
    `,
    
    tidal: `
        <div class="content-section">
            <h1 class="section-header">
                <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor">
                    <path d="M3 12c2-4 6-4 8 0s6 4 8 0" stroke="#4FC3F7" stroke-width="2"/>
                    <path d="M3 18c2-4 6-4 8 0s6 4 8 0" stroke="#4FC3F7" stroke-width="2"/>
                </svg>
                Tidal Power Plant Architecture (Coastal Village)
            </h1>
            
            <div style="background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%); height: 280px; border-radius: 16px; display: flex; align-items: center; justify-content: center; margin: 2rem 0; box-shadow: 0 8px 24px rgba(6,182,212,0.3);">
                <div style="text-align: center; color: white;">
                    <svg viewBox="0 0 140 100" width="140" height="100" fill="none" stroke="white" stroke-width="2.5">
                        <path d="M10 60 Q30 40, 50 60 T90 60 T130 60" fill="none" stroke-width="3"/>
                        <path d="M10 70 Q30 50, 50 70 T90 70 T130 70" fill="none" stroke-width="3"/>
                        <circle cx="70" cy="65" r="18" fill="rgba(255,255,255,0.2)"/>
                        <path d="M70 50 L70 80 M60 65 L80 65" stroke-width="2.5"/>
                        <path d="M62 57 L70 65 L78 57" fill="none"/>
                        <path d="M62 73 L70 65 L78 73" fill="none"/>
                    </svg>
                    <h3 style="margin-top: 1rem; font-size: 1.3rem;">Tidal Turbine System</h3>
                </div>
            </div>
            
            <div class="diagram-container">
                <div class="diagram-title">System Block Diagram</div>
                <div class="diagram-flow">
                    <div class="diagram-box">
                        <div class="diagram-box-title">Tidal Stream</div>
                        <div class="diagram-box-subtitle">Water Currents</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box">
                        <div class="diagram-box-title">Turbines</div>
                        <div class="diagram-box-subtitle">Bi-directional</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box">
                        <div class="diagram-box-title">Generator</div>
                        <div class="diagram-box-subtitle">Electricity</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box">
                        <div class="diagram-box-title">Power Electronics</div>
                        <div class="diagram-box-subtitle">Conditioning</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box">
                        <div class="diagram-box-title">BESS + Microgrid</div>
                        <div class="diagram-box-subtitle">Village Distribution</div>
                    </div>
                </div>
            </div>
            
            <div style="margin: 2rem 0;"></div>
            
            <div class="diagram-container" style="background: linear-gradient(145deg, rgba(79,195,247,0.1), rgba(102,126,234,0.05));">
                <div class="diagram-title">Energy Flow Diagram</div>
                <div class="diagram-flow">
                    <div class="diagram-box" style="background: linear-gradient(135deg, #06b6d4, #0891b2);">
                        <div class="diagram-box-title">Tidal Motion</div>
                        <div class="diagram-box-subtitle">Kinetic Energy</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box" style="background: linear-gradient(135deg, #22d3ee, #06b6d4);">
                        <div class="diagram-box-title">Mechanical Power</div>
                        <div class="diagram-box-subtitle">Turbine Rotation</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box" style="background: linear-gradient(135deg, #38bdf8, #0ea5e9);">
                        <div class="diagram-box-title">Electrical Power</div>
                        <div class="diagram-box-subtitle">Generator Output</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box" style="background: linear-gradient(135deg, #60a5fa, #3b82f6);">
                        <div class="diagram-box-title">Conditioned AC</div>
                        <div class="diagram-box-subtitle">Power Electronics</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box" style="background: linear-gradient(135deg, #818cf8, #6366f1);">
                        <div class="diagram-box-title">Village Power</div>
                        <div class="diagram-box-subtitle">Microgrid</div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 3rem;"></div>
            
            <div class="info-box">
                <h3>Source of Energy</h3>
                <img src="https://via.placeholder.com/1200x300/06b6d4/ffffff?text=GRAVITATIONAL+PULL+%E2%86%92+TIDAL+CURRENTS+%E2%86%92+KINETIC+ENERGY" alt="Tidal Energy Source" style="width: 100%; height: auto; border-radius: 12px; margin: 1rem 0; box-shadow: 0 4px 12px rgba(6,182,212,0.3);">
                <p>Tidal energy comes from the gravitational interaction between the Earth, Moon and Sun which produces predictable, periodic rises and falls in sea level and associated water currents. Two practical sources are exploited: (1) tidal stream (kinetic) energy — fast-moving currents in channels and estuaries, and (2) potential (head) energy — the water level difference between high and low tide (used in barrages/lagoon systems). For a village-scale installation, tidal-stream turbines deployed in an energetic channel or nearshore site are usually preferred because they require less civil construction and have lower ecological impact. Site selection depends on measurable parameters: tidal range, current speed (power ∝ velocity³), bathymetry, seabed type and seasonal variability.</p>
            </div>
            
            <div style="margin: 2.5rem 0;"></div>
            
            <div class="info-box">
                <h3>Conversion Process</h3>
                <p>The conversion chain converts moving water into usable electricity through these steps:</p>
                <p><strong>Hydrodynamic capture</strong> — tidal turbines (horizontal- or vertical-axis) are placed in the current; flowing water applies lift/drag on blades producing torque. Turbines for nearshore village systems are typically bi-directional (work on ebb and flood) and low-to-medium rated (single units 10–100 kW or multiple small units).</p>
                <p><strong>Mechanical to electrical</strong> — the rotor turns a shaft coupled to a generator (direct-drive permanent magnet or gearbox + synchronous/asynchronous generator). Variable-speed operation maximizes energy capture across changing currents.</p>
                <p><strong>Power conditioning</strong> — turbine output is typically variable-frequency AC; power electronics (rectifiers/converters) condition this to stable DC or grid-frequency AC. Control electronics manage torque, rotational speed, soft start and protection.</p>
                <p><strong>Energy management</strong> — an onshore power hub integrates inverter(s), chargers, a microgrid controller and protection. A Battery Energy Storage System (BESS) smooths generation across tidal cycles and supplies power during slack tides. The microgrid controller dispatches power to village loads, manages battery charging/discharging, and coordinates optional grid or backup genset interaction.</p>
                <p><strong>Distribution</strong> — conditioned AC is distributed over a local low-voltage network (or stepped up for export), protected by switchgear, transformers and anti-islanding devices.</p>
            </div>
            
            <div style="margin: 2.5rem 0;"></div>
            
            <div class="info-box">
                <h3>Output / Utilization</h3>
                <p>The plant delivers reliable, predictable electrical energy with a diurnal/tidal cadence: power peaks during strong ebb/flood and falls during slack tide. Typical uses for a coastal village include:</p>
                <p><strong>Domestic loads:</strong> lighting, fans, televisions, phone charging.</p>
                <p><strong>Critical services:</strong> clinic refrigeration, water pumping and treatment, street lighting.</p>
                <p><strong>Community facilities:</strong> schools, cold storage, small enterprises (milling, refrigeration).</p>
                <p><strong>Hybrid buffering:</strong> stored BESS energy fills the gaps between tidal peaks, providing continuous supply to critical circuits and enabling load-shifting to evening hours.</p>
                <p><strong>Optional export:</strong> surplus energy can be sold to a nearby grid or used to charge electric water pumps/equipment.</p>
                <p>Performance metrics are instantaneous power (kW), delivered energy (kWh/day), availability (hours of useful supply per tidal cycle), and system reliability (uptime). With modest batteries and smart load prioritization, a village can achieve continuous essential-power coverage even though raw tidal output is cyclic.</p>
            </div>
            
            <div style="margin: 2.5rem 0;"></div>
            
            <div class="info-box">
                <h3>Real-World Application Relevance</h3>
                <p>A small tidal-stream plant is especially relevant where coastal communities depend on expensive diesel, have unreliable grid access, or need resilient power for essential services. Key benefits include predictability (tidal cycles are highly forecastable unlike wind or solar), fuel independence & cost savings (replacing or reducing diesel reduces operating cost and logistical vulnerability), low visual/civil footprint (compared to barrages, in-stream turbines require less intrusive civil works), and local capacity building (modular turbines simplify staged deployment and local maintenance training, stimulating jobs and community ownership). Well-sited arrays minimize impacts on fisheries and sediment transport; environmental monitoring and adaptive management are essential. For many coastal villages, a modest tidal-stream microgrid — combined with batteries, demand-side management, and optional solar/diesel backup — offers a reliable, low-carbon route to resilient electrification.</p>
            </div>
            
            <div style="margin: 3rem 0;"></div>
            
            <div class="content-section" style="background: linear-gradient(145deg, rgba(79,195,247,0.1), rgba(0,212,255,0.05));">
                <h2 style="color: #4FC3F7; font-size: 1.8rem; margin-bottom: 1.5rem;">Frequently Asked Questions</h2>
                
                <div class="info-box" style="margin-bottom: 1.5rem;">
                    <h3 style="color: #00d4ff;">Q1: What is the theoretical power extraction limit for tidal stream turbines?</h3>
                    <p>The Betz limit (59.3%) applies to tidal turbines as for wind turbines. However, tidal turbines in confined channels can achieve higher effective extraction due to blockage effects. Power density is given by P = ½ ρ A v³ Cp, where ρ is water density (~1025 kg/m³), A is swept area, v is flow velocity, and Cp is power coefficient (typically 0.35-0.45 for practical designs).</p>
                </div>
                
                <div class="info-box" style="margin-bottom: 1.5rem;">
                    <h3 style="color: #00d4ff;">Q2: How does tidal energy differ from wave energy in terms of predictability and energy conversion?</h3>
                    <p>Tidal energy is highly predictable (astronomical forcing, years in advance) while wave energy is stochastic and weather-dependent. Tidal systems use rotational turbines similar to wind turbines; wave energy converters use oscillating water columns, point absorbers, or attenuators. Tidal has higher capacity factors (25-50%) versus wave (15-35%) but requires specific high-velocity sites.</p>
                </div>
                
                <div class="info-box" style="margin-bottom: 1.5rem;">
                    <h3 style="color: #00d4ff;">Q3: What are the key challenges in tidal turbine design and marine deployment?</h3>
                    <p>Challenges include: (1) Biofouling and marine corrosion requiring specialized materials and coatings, (2) Cavitation at blade tips reducing efficiency and causing damage, (3) High installation and maintenance costs in harsh marine environments, (4) Grid integration of variable but predictable output, (5) Environmental impact on marine ecosystems and sediment transport patterns.</p>
                </div>
                
                <div class="info-box" style="margin-bottom: 1.5rem;">
                    <h3 style="color: #00d4ff;">Q4: Explain the role of Battery Energy Storage Systems (BESS) in tidal microgrids.</h3>
                    <p>BESS buffers the cyclic tidal generation (typically 12.4-hour periods with slack tides). It stores excess energy during peak tidal flows and discharges during slack periods or high-demand hours. Sizing depends on desired autonomy hours, load profile, and tidal cycle characteristics. Typical technologies: lithium-ion for high power density, vanadium redox flow for longer duration, or hybrid systems combining both.</p>
                </div>
                
                <div class="info-box">
                    <h3 style="color: #00d4ff;">Q5: How do horizontal-axis and vertical-axis tidal turbines compare in performance?</h3>
                    <p>Horizontal-axis turbines (HATT) have higher efficiency (40-45% Cp) and are more mature but require yaw control for bi-directional flow. Vertical-axis turbines (VATT, e.g., Darrieus, H-rotor) are omni-directional (no yaw needed), simpler mechanically, but have lower peak efficiency (30-35% Cp) and starting torque issues. HATT dominates commercial deployments; VATT suits confined or multi-directional flow sites.</p>
                </div>
            </div>
        </div>
    `,
    
    biogas: `
        <div class="content-section">
            <h1 class="section-header">
                <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor">
                    <ellipse cx="12" cy="16" rx="8" ry="5" fill="#66BB6A"/>
                    <rect x="6" y="6" width="12" height="8" rx="2" fill="#81C784"/>
                </svg>
                Biomass-Based Biogas System (100 Cattle Farm)
            </h1>
            
            <div style="background: linear-gradient(135deg, #4ade80 0%, #10b981 100%); height: 280px; border-radius: 16px; display: flex; align-items: center; justify-content: center; margin: 2rem 0; box-shadow: 0 8px 24px rgba(74,222,128,0.3);">
                <div style="text-align: center; color: white;">
                    <svg viewBox="0 0 120 100" width="120" height="100" fill="none" stroke="white" stroke-width="2.5">
                        <ellipse cx="60" cy="70" rx="35" ry="18" fill="rgba(255,255,255,0.2)"/>
                        <rect x="40" y="30" width="40" height="35" rx="4" fill="rgba(255,255,255,0.25)"/>
                        <ellipse cx="60" cy="30" rx="20" ry="8" fill="rgba(255,255,255,0.15)"/>
                        <path d="M60 20 Q55 10, 60 5 M60 20 Q65 10, 60 5" fill="none" stroke-width="2"/>
                        <circle cx="50" cy="55" r="2.5" fill="white"/>
                        <circle cx="60" cy="50" r="2.5" fill="white"/>
                        <circle cx="70" cy="55" r="2.5" fill="white"/>
                    </svg>
                    <h3 style="margin-top: 1rem; font-size: 1.3rem;">Biogas Digester System</h3>
                </div>
            </div>
            
            <div class="diagram-container">
                <div class="diagram-title">System Block Diagram</div>
                <div class="diagram-flow">
                    <div class="diagram-box">
                        <div class="diagram-box-title">Cattle Manure</div>
                        <div class="diagram-box-subtitle">100 Cattle</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box">
                        <div class="diagram-box-title">Collection</div>
                        <div class="diagram-box-subtitle">Slurry Prep</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box">
                        <div class="diagram-box-title">CSTR Digester</div>
                        <div class="diagram-box-subtitle">Anaerobic (150 m³)</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box">
                        <div class="diagram-box-title">Biogas (192 m³/day)</div>
                        <div class="diagram-box-subtitle">CHP Generator</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box">
                        <div class="diagram-box-title">Power & Heat + Fertilizer</div>
                        <div class="diagram-box-subtitle">373 kWh/day + Digestate</div>
                    </div>
                </div>
            </div>
            
            <div style="margin: 2rem 0;"></div>
            
            <div class="diagram-container" style="background: linear-gradient(145deg, rgba(102,187,106,0.1), rgba(102,126,234,0.05));">
                <div class="diagram-title">Energy Flow Diagram</div>
                <div class="diagram-flow">
                    <div class="diagram-box" style="background: linear-gradient(135deg, #86efac, #4ade80);">
                        <div class="diagram-box-title">Organic Waste</div>
                        <div class="diagram-box-subtitle">Chemical Energy</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box" style="background: linear-gradient(135deg, #6ee7b7, #34d399);">
                        <div class="diagram-box-title">Slurry</div>
                        <div class="diagram-box-subtitle">Pre-treatment</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box" style="background: linear-gradient(135deg, #fde047, #facc15);">
                        <div class="diagram-box-title">Biogas (CH₄+CO₂)</div>
                        <div class="diagram-box-subtitle">Anaerobic Digestion</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box" style="background: linear-gradient(135deg, #fb923c, #f97316);">
                        <div class="diagram-box-title">Combustion</div>
                        <div class="diagram-box-subtitle">CHP System</div>
                    </div>
                    <div class="diagram-arrow">→</div>
                    <div class="diagram-box" style="background: linear-gradient(135deg, #a78bfa, #8b5cf6);">
                        <div class="diagram-box-title">Power + Heat + Fertilizer</div>
                        <div class="diagram-box-subtitle">Final Outputs</div>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 3rem;"></div>
            
            <div class="info-box">
                <h3>Source of Energy</h3>
                <img src="https://via.placeholder.com/1200x300/4ade80/ffffff?text=CATTLE+MANURE+%E2%86%92+ANAEROBIC+DIGESTION+%E2%86%92+BIOGAS" alt="Biogas Energy Source" style="width: 100%; height: auto; border-radius: 12px; margin: 1rem 0; box-shadow: 0 4px 12px rgba(74,222,128,0.3);">
                <p>The primary feedstock is cattle manure produced by the dairy herd. Manure is an organic biomass containing volatile solids (VS) that microorganisms convert to biogas under anaerobic conditions. Advantages of manure as a feedstock for a farm-scale plant: it is continuously generated on-site, easy to collect, reduces odor and pathogen load when treated, and leaves a nutrient-rich digestate useful as fertilizer. For co-digestion, small amounts of crop residues, silage, or food-processing waste can be added to raise methane yield if available.</p>
                <p><strong>Sizing assumptions (conservative estimates):</strong><br>
                • Fresh manure per cow ≈ 40 kg/day<br>
                • Herd = 100 cows → total fresh manure ≈ 4,000 kg/day<br>
                • Total Solids (TS) ≈ 15% of fresh manure<br>
                • Volatile Solids (VS) ≈ 80% of TS → VS fraction = 0.12 kg VS per kg fresh manure</p>
            </div>
            
            <div style="margin: 2.5rem 0;"></div>
            
            <div class="info-box">
                <h3>Conversion Process</h3>
                <p>The anaerobic digestion process converts the VS in manure to biogas (CH₄ + CO₂) through hydrolysis → acidogenesis → acetogenesis → methanogenesis in an oxygen-free digester under controlled temperature.</p>
                <p><strong>Step-by-step material & energy estimate:</strong><br>
                • Fresh manure mass = 100 cows × 40 kg/day = 4,000 kg/day<br>
                • VS mass/day = 4,000 kg/day × 0.12 = 480 kg VS/day<br>
                • Conservative biogas yield ≈ 0.40 m³ biogas / kg VS<br>
                • Biogas production = 480 kg VS/day × 0.40 m³/kg VS = <strong>192 m³ biogas/day</strong></p>
                <p><strong>Digester design:</strong><br>
                • Type: Continuous stirred tank reactor (CSTR) or covered lagoon with mixing<br>
                • Hydraulic Retention Time (HRT): 30 days<br>
                • Required digester volume = 4.0 m³/day × 30 days = 120 m³<br>
                • Recommended design volume: <strong>150 m³</strong> (with safety margin)<br>
                • Operating temperature: mesophilic 35–38 °C<br>
                • Organic loading rate (OLR): 3.2 kg VS/m³/day<br>
                • Mixing: intermittent or continuous to prevent stratification</p>
            </div>
            
            <div style="margin: 2.5rem 0;"></div>
            
            <div class="info-box">
                <h3>Output / Utilization</h3>
                <p><strong>Biogas quantity:</strong> ~192 m³/day (conservative estimate)</p>
                <p><strong>Energy content & useful energy:</strong><br>
                • LHV of biogas ≈ 20 MJ/m³<br>
                • Chemical energy/day = 192 m³/day × 20 MJ/m³ = 3,840 MJ/day<br>
                • Electrical equivalent = 1,066.7 kWh/day chemical energy<br>
                • Gas engine/generator (35% electrical efficiency): <strong>~373 kWh/day</strong><br>
                • Waste heat from CHP (45% thermal recovery): <strong>~480 kWh thermal/day</strong></p>
                <p><strong>Practical uses on a dairy farm:</strong><br>
                • <strong>Electricity:</strong> milk-chillers, parlour equipment, lighting, machinery (373 kWh/day covers substantial farm demand)<br>
                • <strong>Heat:</strong> pasteurization, cleaning/sanitization, space heating, pre-heating digester<br>
                • <strong>Fuel:</strong> upgraded biogas for vehicles or grid injection (if upgrading facility installed)<br>
                • <strong>Digestate:</strong> nutrient-rich liquid/solid residue used as organic fertilizer</p>
                <p><strong>Autonomy example:</strong> If the farm's electrical consumption is ~400–500 kWh/day, the plant could nearly meet electrical needs with CHP heat recovery improving overall energy use.</p>
            </div>
            
            <div style="margin: 2.5rem 0;"></div>
            
            <div class="info-box">
                <h3>Real-World Application Relevance</h3>
                <p><strong>Environmental & operational benefits:</strong><br>
                • <strong>Methane emission reduction:</strong> Capturing methane from manure prevents direct greenhouse gas emissions<br>
                • <strong>Odor and pathogen reduction:</strong> Digestion reduces odor and partially sanitizes manure, improving farm hygiene<br>
                • <strong>Nutrient recycling:</strong> Digestate returns nitrogen, phosphorus and potassium to fields — lowers chemical fertilizer costs<br>
                • <strong>Energy security & cost savings:</strong> On-farm power and heat reduce electricity and fuel costs<br>
                • <strong>Scalability & integration:</strong> System can be scaled or paired with solar/PV for hybrid energy solutions</p>
                <p><strong>Operational considerations & limitations:</strong><br>
                • <strong>Capital cost & payback:</strong> Initial CAPEX is significant; incentives and carbon credits improve economics<br>
                • <strong>Maintenance & skills:</strong> Need trained operators for balancing feedstock, monitoring temperatures, gas handling<br>
                • <strong>Feedstock variability:</strong> Planning for storage and co-substrates helps stabilize gas production<br>
                • <strong>Regulatory & safety:</strong> Gas handling regulations, permits, and safety (flammability, H₂S corrosion, pressure limits) must be observed</p>
            </div>
            
            <div style="margin: 3rem 0;"></div>
            
            <div class="content-section" style="background: linear-gradient(145deg, rgba(102,187,106,0.1), rgba(0,212,255,0.05));">
                <h2 style="color: #66BB6A; font-size: 1.8rem; margin-bottom: 1.5rem;">Frequently Asked Questions</h2>
                
                <div class="info-box" style="margin-bottom: 1.5rem;">
                    <h3 style="color: #00d4ff;">Q1: What are the four stages of anaerobic digestion and their microbial consortia?</h3>
                    <p>The four stages are: (1) Hydrolysis - complex polymers broken into monomers by hydrolytic bacteria, (2) Acidogenesis - fermentative bacteria convert monomers to volatile fatty acids, alcohols, H₂, CO₂, (3) Acetogenesis - acetogenic bacteria produce acetate, H₂, CO₂ from VFAs, (4) Methanogenesis - methanogenic archaea (acetoclastic and hydrogenotrophic) produce CH₄. Each stage requires specific pH, temperature, and retention time optimization.</p>
                </div>
                
                <div class="info-box" style="margin-bottom: 1.5rem;">
                    <h3 style="color: #00d4ff;">Q2: How do mesophilic and thermophilic digestion compare in terms of kinetics and pathogen destruction?</h3>
                    <p>Mesophilic (35-38°C): slower kinetics, HRT 20-40 days, stable operation, lower energy input, moderate pathogen kill. Thermophilic (50-55°C): faster reaction rates, HRT 10-20 days, higher biogas yield, better pathogen destruction (>99.9% coliforms), but requires more heating energy and is sensitive to operational upsets. Choice depends on feedstock, climate, and sanitization requirements.</p>
                </div>
                
                <div class="info-box" style="margin-bottom: 1.5rem;">
                    <h3 style="color: #00d4ff;">Q3: What is Organic Loading Rate (OLR) and how does overloading affect digester performance?</h3>
                    <p>OLR is the mass of volatile solids fed per unit digester volume per day (kg VS/m³/day). Typical range: 1-5 kg VS/m³/day for cattle manure. Overloading causes VFA accumulation, pH drop (<6.5), inhibition of methanogens, reduced gas production, and potential system failure. Underloading reduces economic efficiency. Optimal OLR balances throughput and stability.</p>
                </div>
                
                <div class="info-box" style="margin-bottom: 1.5rem;">
                    <h3 style="color: #00d4ff;">Q4: Explain the concept and benefits of co-digestion in biogas systems.</h3>
                    <p>Co-digestion involves mixing multiple feedstocks (e.g., manure + crop residues + food waste) to optimize C:N ratio (ideal 20-30:1), dilute inhibitors (ammonia, sulfides), increase biogas yield, and stabilize operation. Benefits include higher methane production (up to 50% increase), improved nutrient balance, and waste valorization. Requires careful mixing ratios and monitoring to prevent imbalances.</p>
                </div>
                
                <div class="info-box">
                    <h3 style="color: #00d4ff;">Q5: How does biogas upgrading to biomethane work and what are the main technologies?</h3>
                    <p>Upgrading removes CO₂, H₂S, water, and trace contaminants to achieve >95% CH₄ (biomethane) for grid injection or vehicle fuel. Technologies: (1) Pressure Swing Adsorption (PSA) - physical adsorption on molecular sieves, (2) Water/chemical scrubbing - CO₂ absorption, (3) Membrane separation - selective permeation, (4) Cryogenic separation - differential condensation. Choice depends on scale, purity requirements, and economics. Upgraded biomethane has energy density ~36 MJ/m³.</p>
                </div>
            </div>
        </div>
    `
};

function loadPage(pageId) {
    const content = document.getElementById('content');
    content.style.opacity = '0';
    
    setTimeout(() => {
        content.innerHTML = pages[pageId];
        content.style.opacity = '1';
        
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.dataset.page === pageId) {
                link.classList.add('active');
            }
        });
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 200);
}

document.addEventListener('DOMContentLoaded', () => {
    loadPage('home');
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            loadPage(link.dataset.page);
        });
    });
});
