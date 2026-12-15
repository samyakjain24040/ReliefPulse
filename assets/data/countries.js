(function (global) {
  "use strict";

  global.RELIEFPULSE_COUNTRIES = {
    AF: {
      name: "Afghanistan",
      numbers: [
        { code: "119", label: "Police" },
        { code: "102", label: "Ambulance" },
        { code: "119", label: "Fire" },
      ],
      advisory:
        "Advisory: Monitor seismic/landslide alerts and flash-flood warnings in mountain valleys.",
      portals: [
        {
          label: "UN OCHA Afghanistan",
          url: "https://www.unocha.org/afghanistan",
        },
      ],
    },
    AR: {
      name: "Argentina",
      numbers: [
        { code: "911", label: "Emergency" },
        { code: "103", label: "Civil Defense" },
        { code: "107", label: "Medical (SAME)" },
      ],
      advisory:
        "Advisory: Follow SMN severe storm alerts and SINAGIR civil protection bulletins.",
      portals: [{ label: "SMN Argentina", url: "https://www.smn.gob.ar/" }],
    },
    AU: {
      name: "Australia",
      numbers: [
        { code: "000", label: "Police, Fire & Ambulance" },
        { code: "132 500", label: "SES Storm & Flood Help" },
      ],
      advisory:
        "Advisory: Monitor Bureau of Meteorology (BOM) warnings and state bushfire/flood emergency apps.",
      portals: [
        { label: "BOM Warnings", url: "http://www.bom.gov.au/" },
        { label: "NEMA Australia", url: "https://www.nema.gov.au/" },
      ],
    },
    AT: {
      name: "Austria",
      numbers: [
        { code: "112", label: "EU Emergency" },
        { code: "122", label: "Fire" },
        { code: "144", label: "Ambulance" },
      ],
      advisory:
        "Advisory: Monitor GeoSphere Austria alpine weather, avalanche, and flood warnings.",
      portals: [
        { label: "GeoSphere Austria", url: "https://www.geosphere.at/" },
      ],
    },
    BD: {
      name: "Bangladesh",
      numbers: [
        { code: "999", label: "National Emergency" },
        { code: "1090", label: "Cyclone & Weather IVR" },
      ],
      advisory:
        "Advisory: Follow BMD cyclone signals and FFWC river flood forecasts; move to cyclone shelters when advised.",
      portals: [
        { label: "BMD Weather", url: "https://live6.bmd.gov.bd/" },
        { label: "FFWC Floods", url: "https://www.ffwc.gov.bd/" },
      ],
    },
    BE: {
      name: "Belgium",
      numbers: [
        { code: "112", label: "Fire & Ambulance" },
        { code: "101", label: "Police" },
      ],
      advisory:
        "Advisory: Follow RMI weather warnings and BE-Alert emergency SMS notifications.",
      portals: [{ label: "BE-Alert", url: "https://www.be-alert.be/" }],
    },
    BT: {
      name: "Bhutan",
      numbers: [
        { code: "113", label: "Police" },
        { code: "110", label: "Fire" },
        { code: "112", label: "Medical Emergency" },
      ],
      advisory:
        "Advisory: Monitor NCHM glacial lake outburst flood (GLOF) and landslide advisories.",
      portals: [{ label: "NCHM Bhutan", url: "https://www.nchm.gov.bt/" }],
    },
    BR: {
      name: "Brazil",
      numbers: [
        { code: "193", label: "Fire & Rescue" },
        { code: "192", label: "SAMU Ambulance" },
        { code: "199", label: "Civil Defense" },
      ],
      advisory:
        "Advisory: Monitor CEMADEN landslide/flood alerts and INMET severe weather warnings.",
      portals: [{ label: "INMET", url: "https://portal.inmet.gov.br/" }],
    },
    CA: {
      name: "Canada",
      numbers: [
        { code: "911", label: "Emergency Services" },
        { code: "811", label: "Health & Medical Info" },
      ],
      advisory:
        "Advisory: Follow Environment Canada weather alerts and provincial wildfire/flood advisories.",
      portals: [
        { label: "Get Prepared Canada", url: "https://www.getprepared.gc.ca/" },
        { label: "Weather Canada", url: "https://weather.gc.ca/" },
      ],
    },
    CL: {
      name: "Chile",
      numbers: [
        { code: "131", label: "Ambulance" },
        { code: "132", label: "Fire" },
        { code: "133", label: "Police" },
      ],
      advisory:
        "Advisory: Follow SENAPRED earthquake/tsunami evacuation alerts and SHOA coastal bulletins.",
      portals: [{ label: "SENAPRED", url: "https://senapred.cl/" }],
    },
    CN: {
      name: "China",
      numbers: [
        { code: "110", label: "Police" },
        { code: "119", label: "Fire" },
        { code: "120", label: "Medical Emergency" },
      ],
      advisory:
        "Advisory: Follow CMA typhoon/flood warnings and CENC seismic bulletins.",
      portals: [{ label: "CMA Weather", url: "https://www.cma.gov.cn/en/" }],
    },
    CO: {
      name: "Colombia",
      numbers: [
        { code: "123", label: "Unified Emergency" },
        { code: "119", label: "Fire" },
      ],
      advisory:
        "Advisory: Follow UNGRD disaster alerts and SGC seismic/volcanic activity bulletins.",
      portals: [
        {
          label: "UNGRD Colombia",
          url: "https://portal.gestiondelriesgo.gov.co/",
        },
      ],
    },
    EG: {
      name: "Egypt",
      numbers: [
        { code: "122", label: "Police" },
        { code: "123", label: "Ambulance" },
        { code: "180", label: "Fire" },
      ],
      advisory:
        "Advisory: Follow EMA severe dust-storm and flash-flood advisories.",
      portals: [{ label: "EMA Weather", url: "http://ema.gov.eg/" }],
    },
    FI: {
      name: "Finland",
      numbers: [{ code: "112", label: "Single Emergency" }],
      advisory:
        "Advisory: Monitor FMI weather warnings and 112 Suomi mobile emergency alerts.",
      portals: [
        { label: "FMI Finland", url: "https://en.ilmatieteenlaitos.fi/" },
      ],
    },
    FR: {
      name: "France",
      numbers: [
        { code: "112", label: "EU Emergency" },
        { code: "15", label: "SAMU Medical" },
        { code: "18", label: "Fire & Rescue" },
      ],
      advisory:
        "Advisory: Check Météo-France Vigilance alerts and Vigicrues river flood levels.",
      portals: [
        {
          label: "Vigilance Météo-France",
          url: "https://vigilance.meteofrance.fr/",
        },
      ],
    },
    DE: {
      name: "Germany",
      numbers: [
        { code: "112", label: "Fire & Medical Emergency" },
        { code: "110", label: "Police" },
      ],
      advisory:
        "Advisory: Follow DWD severe weather warnings and BBK NINA/Katwarn civil alerts.",
      portals: [
        { label: "BBK Civil Protection", url: "https://www.bbk.bund.de/" },
        { label: "DWD Weather", url: "https://www.dwd.de/" },
      ],
    },
    GR: {
      name: "Greece",
      numbers: [
        { code: "112", label: "Civil Protection / EU" },
        { code: "199", label: "Fire Service" },
        { code: "166", label: "Ambulance (EKAB)" },
      ],
      advisory:
        "Advisory: Follow 112 Greece wildfire evacuation alerts and NOA seismic updates.",
      portals: [
        { label: "Civil Protection GR", url: "https://civilprotection.gov.gr/" },
      ],
    },
    IN: {
      name: "India",
      numbers: [
        { code: "112", label: "National Emergency" },
        { code: "1078 / 1070", label: "NDMA / State Disaster Helpline" },
        { code: "108", label: "Ambulance & Medical" },
        { code: "101", label: "Fire & Rescue" },
      ],
      advisory:
        "Advisory: Follow IMD cyclone/monsoon bulletins, NDMA seismic alerts, and INCOIS coastal tsunami warnings.",
      portals: [
        { label: "NDMA India", url: "https://ndma.gov.in/" },
        { label: "IMD Weather", url: "https://mausam.imd.gov.in/" },
        { label: "INCOIS Tsunami", url: "https://tsunami.incois.gov.in/" },
      ],
    },
    ID: {
      name: "Indonesia",
      numbers: [
        { code: "112", label: "National Emergency" },
        { code: "115", label: "BASARNAS Search & Rescue" },
        { code: "118", label: "Ambulance" },
      ],
      advisory:
        "Advisory: Monitor BMKG earthquake/tsunami alerts and BNPB volcanic activity notices.",
      portals: [
        { label: "BMKG Indonesia", url: "https://www.bmkg.go.id/" },
        { label: "BNPB", url: "https://bnpb.go.id/" },
      ],
    },
    IR: {
      name: "Iran",
      numbers: [
        { code: "115", label: "Ambulance" },
        { code: "125", label: "Fire" },
        { code: "110", label: "Police" },
        { code: "112", label: "Red Crescent Relief" },
      ],
      advisory:
        "Advisory: Monitor IRIMO weather alerts and IIEES seismic/aftershock bulletins.",
      portals: [{ label: "IRIMO", url: "https://www.irimo.ir/" }],
    },
    IQ: {
      name: "Iraq",
      numbers: [
        { code: "104", label: "Police" },
        { code: "115", label: "Fire" },
        { code: "122", label: "Ambulance" },
      ],
      advisory:
        "Advisory: Follow Civil Defense dust-storm and flood advisories.",
      portals: [{ label: "Iraqi Met", url: "https://meteoseism.gov.iq/" }],
    },
    IE: {
      name: "Ireland",
      numbers: [{ code: "999 / 112", label: "Emergency Services" }],
      advisory: "Advisory: Follow Met Éireann storm/flood warnings.",
      portals: [{ label: "Met Éireann", url: "https://www.met.ie/" }],
    },
    IL: {
      name: "Israel",
      numbers: [
        { code: "100", label: "Police" },
        { code: "101", label: "Medical (MDA)" },
        { code: "102", label: "Fire & Rescue" },
      ],
      advisory:
        "Advisory: Follow Home Front Command alerts and IMS weather/seismic advisories.",
      portals: [{ label: "IMS Weather", url: "https://ims.gov.il/en" }],
    },
    IT: {
      name: "Italy",
      numbers: [
        { code: "112", label: "Single Emergency" },
        { code: "115", label: "Fire & Rescue" },
        { code: "118", label: "Medical Emergency" },
      ],
      advisory:
        "Advisory: Follow Protezione Civile seismic, volcanic, and weather alerts.",
      portals: [
        {
          label: "Protezione Civile",
          url: "https://www.protezionecivile.gov.it/",
        },
      ],
    },
    JP: {
      name: "Japan",
      numbers: [
        { code: "119", label: "Fire & Ambulance" },
        { code: "110", label: "Police" },
        { code: "171", label: "Disaster Voice Messaging" },
      ],
      advisory:
        "Advisory: Follow JMA Earthquake Early Warnings (EEW) and coastal tsunami evacuation orders immediately.",
      portals: [
        { label: "JMA Warnings", url: "https://www.jma.go.jp/jma/indexe.html" },
        {
          label: "Safety Tips (JNTO)",
          url: "https://www.jnto.go.jp/safety-tips/eng/",
        },
      ],
    },
    KE: {
      name: "Kenya",
      numbers: [
        { code: "999 / 112", label: "National Emergency" },
        { code: "1199", label: "Kenya Red Cross" },
      ],
      advisory:
        "Advisory: Follow KMD flood/rain advisories and NDOC emergency bulletins.",
      portals: [{ label: "Kenya Met", url: "https://meteo.go.ke/" }],
    },
    MY: {
      name: "Malaysia",
      numbers: [
        { code: "999", label: "Emergency Services" },
        { code: "112", label: "Mobile Emergency" },
      ],
      advisory:
        "Advisory: Monitor MET Malaysia monsoon/flood warnings and NADMA bulletins.",
      portals: [
        { label: "MET Malaysia", url: "https://www.met.gov.my/" },
        { label: "NADMA", url: "https://www.nadma.gov.my/" },
      ],
    },
    MV: {
      name: "Maldives",
      numbers: [
        { code: "119", label: "Police" },
        { code: "118", label: "Fire & Rescue" },
        { code: "102", label: "Ambulance" },
      ],
      advisory:
        "Advisory: Monitor MMS swell-surge, storm, and tsunami advisories.",
      portals: [
        { label: "Maldives Met", url: "https://www.meteorology.gov.mv/" },
      ],
    },
    MX: {
      name: "Mexico",
      numbers: [{ code: "911", label: "National Emergency" }],
      advisory:
        "Advisory: Follow SASMEX seismic alerts, CENAPRED volcano notices, and CONAGUA storm warnings.",
      portals: [
        { label: "CENAPRED", url: "https://www.gob.mx/cenapred" },
      ],
    },
    MA: {
      name: "Morocco",
      numbers: [
        { code: "19", label: "Police" },
        { code: "15", label: "Fire & Ambulance" },
      ],
      advisory:
        "Advisory: Follow DGM weather warnings and Civil Protection seismic advisories.",
      portals: [{ label: "Maroc Météo", url: "https://www.marocmeteo.ma/" }],
    },
    MM: {
      name: "Myanmar",
      numbers: [
        { code: "199", label: "Police" },
        { code: "191", label: "Fire" },
        { code: "192", label: "Ambulance" },
      ],
      advisory:
        "Advisory: Follow DMH cyclone, flood, and earthquake bulletins.",
      portals: [{ label: "DMH Myanmar", url: "https://www.moezala.gov.mm/" }],
    },
    NP: {
      name: "Nepal",
      numbers: [
        { code: "100", label: "Police" },
        { code: "101", label: "Fire Brigade" },
        { code: "102", label: "Ambulance" },
        { code: "1149", label: "NDRRMA Disaster Helpline" },
      ],
      advisory:
        "Advisory: Monitor NDRRMA seismic/landslide alerts and DHM flood/monsoon warnings.",
      portals: [
        { label: "NDRRMA Nepal", url: "https://bipadportal.gov.np/" },
        { label: "DHM Weather", url: "https://www.dhm.gov.np/" },
      ],
    },
    NL: {
      name: "Netherlands",
      numbers: [{ code: "112", label: "Emergency Services" }],
      advisory:
        "Advisory: Monitor KNMI weather codes and NL-Alert emergency cell broadcasts.",
      portals: [{ label: "KNMI Weather", url: "https://www.knmi.nl/" }],
    },
    NZ: {
      name: "New Zealand",
      numbers: [{ code: "111", label: "Police, Fire & Ambulance" }],
      advisory:
        "Advisory: Monitor GeoNet earthquake/volcano alerts and NEMA tsunami warnings.",
      portals: [
        { label: "GeoNet NZ", url: "https://www.geonet.org.nz/" },
        { label: "Get Ready NZ", url: "https://getready.govt.nz/" },
      ],
    },
    NG: {
      name: "Nigeria",
      numbers: [{ code: "112", label: "National Emergency" }],
      advisory:
        "Advisory: Follow NiMet flood/storm forecasts and NEMA state advisories.",
      portals: [{ label: "NEMA Nigeria", url: "https://nema.gov.ng/" }],
    },
    NO: {
      name: "Norway",
      numbers: [
        { code: "110", label: "Fire" },
        { code: "112", label: "Police" },
        { code: "113", label: "Medical" },
      ],
      advisory:
        "Advisory: Monitor Yr / MET Norway storm, flood, and landslide warnings.",
      portals: [{ label: "Varsom.no", url: "https://www.varsom.no/en/" }],
    },
    PK: {
      name: "Pakistan",
      numbers: [
        { code: "1122", label: "Rescue & Medical" },
        { code: "15", label: "Police" },
        { code: "16", label: "Fire Brigade" },
      ],
      advisory:
        "Advisory: Follow NDMA Pakistan flood/earthquake alerts and PMD weather warnings.",
      portals: [
        { label: "NDMA Pakistan", url: "https://www.ndma.gov.pk/" },
        { label: "PMD Weather", url: "https://www.pmd.gov.pk/" },
      ],
    },
    PE: {
      name: "Peru",
      numbers: [
        { code: "105", label: "Police" },
        { code: "116", label: "Fire" },
        { code: "106", label: "SAMU Medical" },
      ],
      advisory:
        "Advisory: Follow IGP earthquake alerts and INDECI tsunami/landslide notices.",
      portals: [{ label: "INDECI Peru", url: "https://www.gob.pe/indeci" }],
    },
    PH: {
      name: "Philippines",
      numbers: [
        { code: "911", label: "National Emergency" },
        { code: "143", label: "Philippine Red Cross" },
      ],
      advisory:
        "Advisory: Follow PAGASA typhoon signals and PHIVOLCS earthquake/volcano bulletins.",
      portals: [
        { label: "NDRRMC", url: "https://ndrrmc.gov.ph/" },
        { label: "PHIVOLCS", url: "https://www.phivolcs.dost.gov.ph/" },
      ],
    },
    PL: {
      name: "Poland",
      numbers: [
        { code: "112", label: "Single Emergency" },
        { code: "998", label: "Fire" },
        { code: "999", label: "Ambulance" },
      ],
      advisory:
        "Advisory: Monitor IMGW weather/flood alerts and RCB SMS warnings.",
      portals: [{ label: "IMGW", url: "https://www.imgw.pl/" }],
    },
    PT: {
      name: "Portugal",
      numbers: [{ code: "112", label: "Single Emergency" }],
      advisory:
        "Advisory: Follow IPMA wildfire/storm warnings and ANEPC civil protection alerts.",
      portals: [{ label: "IPMA Portugal", url: "https://www.ipma.pt/" }],
    },
    RU: {
      name: "Russia",
      numbers: [
        { code: "112", label: "Unified Emergency" },
        { code: "101", label: "Fire & EMERCOM" },
        { code: "103", label: "Ambulance" },
      ],
      advisory:
        "Advisory: Follow EMERCOM regional alerts and Roshydromet storm/flood warnings.",
      portals: [{ label: "EMERCOM", url: "https://en.mchs.gov.ru/" }],
    },
    SA: {
      name: "Saudi Arabia",
      numbers: [
        { code: "911", label: "Unified Emergency (Riyadh/Makkah/East)" },
        { code: "998", label: "Civil Defense" },
        { code: "997", label: "Red Crescent Ambulance" },
      ],
      advisory:
        "Advisory: Follow NCM heavy rain/dust-storm alerts and Civil Defense advisories.",
      portals: [{ label: "NCM Saudi", url: "https://ncm.gov.sa/" }],
    },
    SG: {
      name: "Singapore",
      numbers: [
        { code: "995", label: "SCDF Fire & Ambulance" },
        { code: "999", label: "Police" },
      ],
      advisory:
        "Advisory: Follow NEA heavy rain/haze alerts and SCDF myResponder notifications.",
      portals: [
        { label: "NEA Weather", url: "https://www.nea.gov.sg/" },
        { label: "SCDF", url: "https://www.scdf.gov.sg/" },
      ],
    },
    ZA: {
      name: "South Africa",
      numbers: [
        { code: "10111", label: "Police" },
        { code: "10177", label: "Ambulance & Fire" },
        { code: "112", label: "Mobile Emergency" },
      ],
      advisory:
        "Advisory: Follow SAWS severe weather/flood warnings and NDMC provincial advisories.",
      portals: [
        { label: "SAWS Weather", url: "https://www.weathersa.co.za/" },
      ],
    },
    KR: {
      name: "South Korea",
      numbers: [
        { code: "119", label: "Fire, Rescue & Ambulance" },
        { code: "112", label: "Police" },
      ],
      advisory:
        "Advisory: Follow KMA typhoon/earthquake alerts and Ministry of Interior emergency cell broadcasts.",
      portals: [
        { label: "KMA Weather", url: "https://www.weather.go.kr/w/index.do" },
      ],
    },
    ES: {
      name: "Spain",
      numbers: [{ code: "112", label: "Single Emergency" }],
      advisory:
        "Advisory: Monitor AEMET severe weather/wildfire alerts and Protección Civil notices.",
      portals: [{ label: "AEMET", url: "https://www.aemet.es/" }],
    },
    LK: {
      name: "Sri Lanka",
      numbers: [
        { code: "119", label: "Police Emergency" },
        { code: "117", label: "Disaster Management Center" },
        { code: "1990", label: "Suwa Seriya Ambulance" },
      ],
      advisory:
        "Advisory: Monitor DMC landslide/flood warnings and Department of Meteorology advisories.",
      portals: [
        { label: "DMC Sri Lanka", url: "https://www.dmc.gov.lk/" },
        { label: "Met Dept", url: "https://www.meteo.gov.lk/" },
      ],
    },
    SE: {
      name: "Sweden",
      numbers: [{ code: "112", label: "Emergency Services" }],
      advisory:
        "Advisory: Monitor SMHI weather warnings and Krisinformation.se.",
      portals: [
        { label: "Krisinformation.se", url: "https://www.krisinformation.se/en" },
      ],
    },
    CH: {
      name: "Switzerland",
      numbers: [
        { code: "112", label: "EU Emergency" },
        { code: "118", label: "Fire" },
        { code: "144", label: "Ambulance" },
      ],
      advisory:
        "Advisory: Follow MeteoSwiss and Alertswiss natural hazard bulletins.",
      portals: [{ label: "Alertswiss", url: "https://www.alert.swiss/" }],
    },
    TW: {
      name: "Taiwan",
      numbers: [
        { code: "119", label: "Fire & Ambulance" },
        { code: "110", label: "Police" },
      ],
      advisory:
        "Advisory: Follow CWA earthquake/typhoon alerts and PWS cell-broadcast warnings.",
      portals: [
        { label: "CWA Taiwan", url: "https://www.cwa.gov.tw/eng/" },
      ],
    },
    TH: {
      name: "Thailand",
      numbers: [
        { code: "191", label: "Police" },
        { code: "1669", label: "Medical Emergency" },
        { code: "1784", label: "Disaster Prevention (DDPM)" },
      ],
      advisory:
        "Advisory: Monitor TMD storm/flood warnings and NDWC tsunami advisories.",
      portals: [
        { label: "TMD Weather", url: "https://www.tmd.go.th/en" },
        { label: "DDPM Thailand", url: "https://www.disaster.go.th/" },
      ],
    },
    TR: {
      name: "Turkey",
      numbers: [{ code: "112", label: "Single Emergency & AFAD" }],
      advisory:
        "Advisory: Follow AFAD earthquake/aftershock updates and MGM severe weather warnings.",
      portals: [{ label: "AFAD", url: "https://en.afad.gov.tr/" }],
    },
    UA: {
      name: "Ukraine",
      numbers: [
        { code: "112", label: "Unified Emergency" },
        { code: "101", label: "State Emergency (DSNS)" },
        { code: "103", label: "Medical Emergency" },
      ],
      advisory:
        "Advisory: Follow DSNS civil emergency alerts and local authority instructions.",
      portals: [{ label: "DSNS Ukraine", url: "https://dsns.gov.ua/" }],
    },
    AE: {
      name: "United Arab Emirates",
      numbers: [
        { code: "999", label: "Police" },
        { code: "998", label: "Ambulance" },
        { code: "997", label: "Civil Defense / Fire" },
      ],
      advisory:
        "Advisory: Follow NCM severe weather/dust-storm alerts and NCEMA public advisories.",
      portals: [
        { label: "NCEMA UAE", url: "https://www.ncema.gov.ae/" },
        { label: "NCM Weather", url: "https://www.ncm.gov.ae/" },
      ],
    },
    GB: {
      name: "United Kingdom",
      numbers: [
        { code: "999 / 112", label: "Emergency Services" },
        { code: "101", label: "Non-Emergency Police" },
        { code: "111", label: "NHS Medical Advice" },
      ],
      advisory:
        "Advisory: Check Met Office severe weather warnings and Environment Agency flood alerts.",
      portals: [
        { label: "Met Office", url: "https://www.metoffice.gov.uk/" },
        { label: "GOV.UK Prepare", url: "https://prepare.campaign.gov.uk/" },
      ],
    },
    US: {
      name: "United States",
      numbers: [
        { code: "911", label: "Police, Fire & Medical" },
        { code: "211", label: "Disaster & Community Info" },
        { code: "1-800-621-3362", label: "FEMA Helpline" },
      ],
      advisory:
        "Advisory: Monitor NOAA Weather Radio, NWS severe storm/tornado warnings, and FEMA Ready.gov evacuation notices.",
      portals: [
        { label: "Ready.gov (FEMA)", url: "https://www.ready.gov/" },
        { label: "NOAA / NWS", url: "https://www.weather.gov/" },
        { label: "USGS Earthquakes", url: "https://earthquake.usgs.gov/" },
      ],
    },
    VN: {
      name: "Vietnam",
      numbers: [
        { code: "113", label: "Police" },
        { code: "114", label: "Fire & Rescue" },
        { code: "115", label: "Ambulance" },
      ],
      advisory:
        "Advisory: Follow NCHMF typhoon and flash-flood alerts in coastal and central provinces.",
      portals: [{ label: "NCHMF Weather", url: "https://nchmf.gov.vn/" }],
    },
    INTL: {
      name: "International / Other",
      numbers: [
        { code: "112", label: "Global GSM / EU Emergency" },
        { code: "911", label: "Americas Emergency" },
        { code: "999", label: "Commonwealth Standard" },
      ],
      advisory:
        "Advisory: Follow your local civil defense authority and monitor global UN GDACS / ReliefWeb alerts.",
      portals: [
        { label: "UN GDACS", url: "https://www.gdacs.org/" },
        { label: "ReliefWeb", url: "https://reliefweb.int/" },
      ],
    },
  };
})(window);
