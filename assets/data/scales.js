(function (global) {
  "use strict";

  const DISASTER_SCALES = {
    earthquake: {
      title: "Earthquake Magnitude Scale",
      unitLabel: "Magnitude Tier",
      tiers: [
        {
          range: "M0.0 – M2.9",
          name: "Micro",
          action:
            "Rarely felt by people; logged by seismographs for fault mapping and research.",
        },
        {
          range: "M3.0 – M4.9",
          name: "Minor to Light",
          action:
            "Felt indoors; triggers automated alerts on apps like NCS BhooKamp and NDMA SACHET.",
        },
        {
          range: "M5.0 – M6.9",
          name: "Moderate to Strong",
          action:
            "Can damage poorly built structures; activates state/district emergency operation centers.",
        },
        {
          range: "M7.0+",
          name: "Major to Great",
          action:
            "Widespread destruction; triggers full deployment of forces like the National Disaster Response Force (NDRF).",
        },
      ],
    },
    flood: {
      title: "Flood Severity Scale",
      unitLabel: "Flood Stage",
      tiers: [
        {
          range: "Level 1",
          name: "Normal / Watch",
          action:
            "Water below warning level; routine river gauge and reservoir monitoring.",
        },
        {
          range: "Level 2",
          name: "Warning Level",
          action:
            "River approaching danger mark; low-lying area advisories and drainage checks.",
        },
        {
          range: "Level 3",
          name: "Danger Level",
          action:
            "Bank overflow and inundation; evacuation of floodplains and relief camp activation.",
        },
        {
          range: "Level 4",
          name: "Extreme / Flash Flood",
          action:
            "Widespread submergence; NDRF/SDRF boat and helicopter rescue deployment.",
        },
      ],
    },
    wildfire: {
      title: "Wildfire Danger & Intensity Scale",
      unitLabel: "Fire Tier",
      tiers: [
        {
          range: "Tier 1",
          name: "Low / Spot",
          action:
            "Localized brush fire; monitored via satellite thermal hotspots and forest rangers.",
        },
        {
          range: "Tier 2",
          name: "Moderate",
          action:
            "Active perimeter spread; local fire crews and containment lines deployed.",
        },
        {
          range: "Tier 3",
          name: "High / Severe",
          action:
            "Rapidly spreading crown fire; smoke advisories and perimeter evacuations.",
        },
        {
          range: "Tier 4",
          name: "Extreme / Megafire",
          action:
            "Threatening settlements and infrastructure; aerial water drops and mass evacuation.",
        },
      ],
    },
    storm: {
      title: "Cyclone & Severe Storm Scale (SI Wind)",
      unitLabel: "Wind / Intensity",
      tiers: [
        {
          range: "17 – 32 m/s",
          name: "Depression / Tropical Storm",
          action:
            "Squally winds and heavy rain; coastal fishing warnings and port alerts.",
        },
        {
          range: "33 – 46 m/s",
          name: "Cyclonic Storm",
          action:
            "Tree and power-line damage; coastal shelter preparation and utility standby.",
        },
        {
          range: "47 – 61 m/s",
          name: "Severe / Very Severe Cyclone",
          action:
            "Structural roof damage and storm surge; mandatory coastal evacuation.",
        },
        {
          range: "> 61 m/s",
          name: "Super Cyclone",
          action:
            "Catastrophic wind and surge; full NDRF and armed forces relief deployment.",
        },
      ],
    },
    volcano: {
      title: "Volcanic Alert Level Scale",
      unitLabel: "Alert Level",
      tiers: [
        {
          range: "Level 1",
          name: "Normal / Background",
          action:
            "Baseline seismic and gas monitoring; no eruption imminent.",
        },
        {
          range: "Level 2",
          name: "Advisory",
          action:
            "Elevated unrest or steaming; trail closures near crater rim.",
        },
        {
          range: "Level 3",
          name: "Watch",
          action:
            "Heightened eruption likelihood or minor ash; aviation and exclusion zone alerts.",
        },
        {
          range: "Level 4",
          name: "Warning",
          action:
            "Hazardous eruption underway; ashfall masks, flight diversions, and evacuation.",
        },
      ],
    },
  };

  function classifyEvent(ev) {
    const cat = ev.category || "flood";
    const scale = DISASTER_SCALES[cat] || DISASTER_SCALES.flood;
    const titleLower = String(ev.title || "").toLowerCase();

    if (cat === "earthquake") {
      const mag = Number(ev.magnitude ?? 0);
      if (mag >= 7.0) return scale.tiers[3];
      if (mag >= 5.0) return scale.tiers[2];
      if (mag >= 3.0) return scale.tiers[1];
      return scale.tiers[0];
    }

    if (cat === "storm") {
      if (
        titleLower.includes("super") ||
        titleLower.includes("category 4") ||
        titleLower.includes("category 5")
      ) {
        return scale.tiers[3];
      }
      if (
        titleLower.includes("hurricane") ||
        titleLower.includes("typhoon") ||
        titleLower.includes("severe")
      ) {
        return scale.tiers[2];
      }
      if (titleLower.includes("cyclone") || titleLower.includes("storm")) {
        return scale.tiers[1];
      }
      return scale.tiers[0];
    }

    if (cat === "volcano") {
      if (titleLower.includes("eruption") || titleLower.includes("warning")) {
        return scale.tiers[3];
      }
      if (titleLower.includes("watch") || titleLower.includes("ash")) {
        return scale.tiers[2];
      }
      return scale.tiers[1];
    }

    if (cat === "wildfire") {
      if (titleLower.includes("mega") || titleLower.includes("extreme")) {
        return scale.tiers[3];
      }
      if (titleLower.includes("complex") || titleLower.includes("severe")) {
        return scale.tiers[2];
      }
      return scale.tiers[1];
    }

    // Flood
    if (titleLower.includes("flash") || titleLower.includes("extreme")) {
      return scale.tiers[3];
    }
    if (titleLower.includes("severe") || titleLower.includes("major")) {
      return scale.tiers[2];
    }
    return scale.tiers[1];
  }

  global.RELIEFPULSE_SCALES = DISASTER_SCALES;
  global.classifyDisasterEvent = classifyEvent;
})(window);
