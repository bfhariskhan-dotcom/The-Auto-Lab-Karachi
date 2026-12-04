import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve(process.cwd(), 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });
const DB_PATH = path.join(DATA_DIR, 'autolab.db');

export const db = new DatabaseSync(DB_PATH);

export function initDatabase() {
  db.exec(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS hero_slides (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      eyebrow TEXT NOT NULL,
      headline TEXT NOT NULL,
      highlight_word TEXT NOT NULL,
      description TEXT NOT NULL,
      primary_cta_label TEXT NOT NULL,
      primary_cta_href TEXT NOT NULL,
      secondary_cta_label TEXT NOT NULL,
      secondary_cta_href TEXT NOT NULL,
      image_url TEXT NOT NULL,
      sort_order INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS services (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      short_description TEXT NOT NULL,
      overview TEXT NOT NULL,
      image_url TEXT NOT NULL,
      features_json TEXT NOT NULL DEFAULT '[]',
      benefits_json TEXT NOT NULL DEFAULT '[]',
      process_json TEXT NOT NULL DEFAULT '[]',
      faqs_json TEXT NOT NULL DEFAULT '[]',
      price_note TEXT NOT NULL DEFAULT '',
      published INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category TEXT NOT NULL,
      vehicle_make TEXT NOT NULL,
      summary TEXT NOT NULL,
      scope TEXT NOT NULL,
      image_url TEXT NOT NULL,
      gallery_json TEXT NOT NULL DEFAULT '[]',
      before_image_url TEXT NOT NULL DEFAULT '',
      after_image_url TEXT NOT NULL DEFAULT '',
      services_involved_json TEXT NOT NULL DEFAULT '[]',
      completed_date TEXT NOT NULL DEFAULT '',
      published INTEGER NOT NULL DEFAULT 1,
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS inquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT UNIQUE NOT NULL,
      type TEXT NOT NULL DEFAULT 'quote',
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      vehicle TEXT NOT NULL DEFAULT '',
      service_slug TEXT NOT NULL DEFAULT '',
      service_title TEXT NOT NULL DEFAULT '',
      preferred_date TEXT NOT NULL DEFAULT '',
      location TEXT NOT NULL DEFAULT '',
      budget_range TEXT NOT NULL DEFAULT '',
      message TEXT NOT NULL DEFAULT '',
      attachment_name TEXT NOT NULL DEFAULT '',
      attachment_data_url TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'New',
      internal_notes TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      booking_code TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL DEFAULT '',
      vehicle TEXT NOT NULL DEFAULT '',
      service_slug TEXT NOT NULL DEFAULT '',
      service_title TEXT NOT NULL DEFAULT '',
      appointment_date TEXT NOT NULL,
      appointment_time TEXT NOT NULL,
      location TEXT NOT NULL DEFAULT '',
      notes TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Pending',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS testimonials (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      customer_name TEXT NOT NULL,
      vehicle TEXT NOT NULL DEFAULT '',
      rating INTEGER NOT NULL DEFAULT 5,
      review_text TEXT NOT NULL,
      image_url TEXT NOT NULL DEFAULT '',
      service_slug TEXT NOT NULL DEFAULT '',
      published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS faqs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      answer TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'General',
      sort_order INTEGER NOT NULL DEFAULT 0,
      published INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS newsletter_subscribers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS gallery_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      type TEXT NOT NULL DEFAULT 'image',
      src TEXT NOT NULL,
      poster TEXT NOT NULL DEFAULT '',
      alt TEXT NOT NULL DEFAULT 'The Auto Lab Workshop Gallery',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  seedDefaults();
  syncUpdatedMediaAndCopy();
}

const DEFAULT_SETTINGS = {
  businessName: 'The Auto Lab',
  tagline: 'European Car Specialists — Karachi',
  logoUrl: 'https://i.postimg.cc/JhF2SHBD/2e5bc967-3bd7-4e12-8cf0-065fc42959f4.jpg',
  phone: '+92 312 8731401',
  whatsapp: '923128731401',
  email: 'info@theautolabkarachi.pk',
  address: 'LS-20 Block A, Bagh-e-Malir, Main Jamia Millia Road, Karachi',
  hours: 'Appointment Based · Sat – Thu (Friday Off)',
  facebookUrl: 'https://www.facebook.com/share/1HfDuipSjb/?mibextid=wwXIfr',
  instagramUrl: 'https://www.instagram.com/theautolabkarachi?knvt=MXFyNm9ybTBlbXVibA%3D%3D&utm_source=qr',
  tiktokUrl:
    'https://www.tiktok.com/@the.auto.lab?_r=1&_d=f2a821fe2b924f&sec_uid=MS4wLjABAAAAJA4bvh36QFKKgvf-f7ObQSv-EiiTsVmN_GCfXhInmKrOBGepMPA87ZFkpyqh_nI5&share_author_id=7271319481250595846&sharer_language=en&source=h5_m&u_code=e9ia7h43c4b6ji&item_author_type=1&utm_source=copy&share_enter_from=personal_homepage&tt_from=copy&enable_checksum=1&utm_medium=ios&share_link_id=E7A82F28-DF32-467E-BA45-E017F68815CB&user_id=7271319481250595846&sec_user_id=MS4wLjABAAAAJA4bvh36QFKKgvf-f7ObQSv-EiiTsVmN_GCfXhInmKrOBGepMPA87ZFkpyqh_nI5&utm_campaign=client_share&panel_source_v2=qrcode_panel&social_share_type=5&share_app_id=1233',
  youtubeUrl: '',
  linkedinUrl: '',
  announcementItems: [
    'Mercedes-Benz · BMW · Audi · Porsche · Volkswagen Specialists in Karachi',
    'New Workshop Equipment: Dedicated OEM ECM / PCM Programming & Coding',
    'Appointment-Based Workshop · Sat – Thu (Friday Off) · Bay Slots from 2:00 PM',
    'Workshop Address: LS-20 Block A, Bagh-e-Malir, Main Jamia Millia Road, Karachi',
  ],
  serviceAreas: [
    'Bagh-e-Malir & Jamia Millia Road',
    'Malir Cantt & Model Colony',
    'Shahrah-e-Faisal & PECHS',
    'DHA & Clifton Karachi',
    'Gulshan-e-Iqbal & Gulistan-e-Johar',
    'Korangi & Bahadurabad',
  ],
  aboutStory:
    'At The Auto Lab in Karachi, we bring focused technical expertise and a detail-first approach to European vehicle care. Located at LS-20 Block A, Bagh-e-Malir, Main Jamia Millia Road, our workshop is equipped to handle everything from system-level fault diagnosis to complete engine and drivetrain repairs.',
  aboutMission:
    'To identify every mechanical and electrical issue accurately, explain the exact repair path clearly, and deliver factory-grade workmanship without guesswork.',
  aboutVision:
    'To be Karachi’s most trusted independent diagnostic and mechanical workshop for Mercedes-Benz, BMW, Audi, Porsche, and Volkswagen owners.',
  aboutValues: [
    'Focused European vehicle expertise',
    'Modern computerized diagnostic equipment',
    'Transparent inspection before work begins',
    'Detail-driven mechanical craftsmanship',
  ],
  privacyPolicy:
    'The Auto Lab Karachi collects your contact and vehicle information solely to prepare repair estimates, schedule workshop inspections, and communicate regarding your vehicle service. We never sell or share customer information with third-party marketers.',
  termsConditions:
    'All diagnostic assessments and mechanical estimates are reviewed with the vehicle owner prior to work commencing. Appointment times reserve dedicated bay and technician availability at our Bagh-e-Malir workshop.',
  maintenanceMode: false,
  bookingEnabled: true,
  availableTimeSlots: [
    '02:00 PM',
    '03:30 PM',
    '05:00 PM',
    '06:30 PM',
    '08:00 PM',
    '09:30 PM',
  ],
};

function seedDefaults() {
  const existingConfig = db
    .prepare('SELECT value FROM site_settings WHERE key = ?')
    .get('public_settings') as { value: string } | undefined;

  if (!existingConfig) {
    db.prepare('INSERT INTO site_settings (key, value) VALUES (?, ?)').run(
      'public_settings',
      JSON.stringify(DEFAULT_SETTINGS)
    );
  }

  const slideCount = (
    db.prepare('SELECT COUNT(*) as count FROM hero_slides').get() as { count: number }
  ).count;
  if (slideCount === 0) {
    const insertSlide = db.prepare(`
      INSERT INTO hero_slides (
        eyebrow, headline, highlight_word, description,
        primary_cta_label, primary_cta_href, secondary_cta_label, secondary_cta_href,
        image_url, sort_order, published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    insertSlide.run(
      'Karachi · Bagh-e-Malir',
      'German Cars.',
      'Expert Care.',
      'Specialist diagnostics & mechanical care in Karachi.',
      'Book Appointment',
      '/book',
      'Our Services',
      '/services',
      '/src/assets/images/hero_german_workshop_1796299437995.jpg',
      1
    );
    insertSlide.run(
      'OEM System Scanning',
      'Precision',
      'Diagnostics.',
      'Full module scanning & electrical fault tracing.',
      'Request Quote',
      '/quote',
      'Diagnostics',
      '/services/computer-diagnostics',
      '/src/assets/images/hero_computer_diagnostics_1796299439248.jpg',
      2
    );
    insertSlide.run(
      'Engine · Transmission · Chassis',
      'Complete',
      'Mechanical Care.',
      'Engine overhauls, drivetrain & suspension specialists.',
      'Our Projects',
      '/projects',
      'Contact Us',
      '/contact',
      '/src/assets/images/hero_audi_drivetrain_1796299437987.jpg',
      3
    );
  }

  const serviceCount = (
    db.prepare('SELECT COUNT(*) as count FROM services').get() as { count: number }
  ).count;
  if (serviceCount === 0) {
    const insertService = db.prepare(`
      INSERT INTO services (
        slug, title, category, short_description, overview, image_url,
        features_json, benefits_json, process_json, faqs_json, price_note, sort_order, published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);

    insertService.run(
      'computer-diagnostics',
      'Computer Diagnostics',
      'Diagnostics',
      'System scanning, fault-code analysis and structured troubleshooting for modern European vehicles.',
      'Modern Mercedes-Benz, BMW, Audi, and Porsche models rely on interconnected control modules. Our computerized diagnostic workflow reads fault memory, monitors live sensor streams, and pinpoints root causes before replacing parts.',
      '/src/assets/images/hero_computer_diagnostics_1796299439248.jpg',
      JSON.stringify([
        'Full vehicle ECU, TCU & ABS module scan',
        'Live data stream and actuator testing',
        'Check-engine, airbag and chassis fault tracing',
        'Pre-purchase European vehicle health inspection',
      ]),
      JSON.stringify([
        'Eliminates trial-and-error part replacement',
        'Clear fault report explained in plain language',
        'Supports Mercedes, BMW, Audi, VW & Porsche',
      ]),
      JSON.stringify([
        { title: 'Initial Scan', description: 'Connect OEM-grade scanner across all control units.' },
        { title: 'Live Verification', description: 'Test suspect sensors, actuators, and wiring under load.' },
        { title: 'Clear Report', description: 'Review findings and exact repair options with you.' },
      ]),
      JSON.stringify([
        {
          question: 'How long does a full computerized diagnostic scan take?',
          answer: 'Standard multi-module scans and initial verification typically take 45 to 90 minutes depending on the symptoms.',
        },
        {
          question: 'Do you explain the fault codes before starting repairs?',
          answer: 'Yes. We walk you through the findings and obtain your approval before any mechanical or electrical work proceeds.',
        },
      ]),
      'Inspection fee confirmed on booking',
      1
    );

    insertService.run(
      'engine-repair-overhaul',
      'Engine Repair & Overhaul',
      'Engine',
      'Engine troubleshooting, timing service, repair and full overhaul work with meticulous workmanship.',
      'Whether addressing oil leaks, timing chain wear, cooling system failures, or complete engine rebuilds, The Auto Lab treats European powertrains with strict torque specs and clean assembly discipline.',
      '/src/assets/images/service_engine_overhaul_1796299437243.jpg',
      JSON.stringify([
        'Timing chain, tensioner & cam phaser service',
        'Cylinder head, gasket & valve cover sealing',
        'Turbocharger, intercooler & cooling system repairs',
        'Complete engine rebuilds to factory tolerances',
      ]),
      JSON.stringify([
        'Restores smooth power delivery and compression',
        'Prevents recurring oil and coolant leaks',
        'Detailed parts breakdown prior to assembly',
      ]),
      JSON.stringify([
        { title: 'Compression & Leak Check', description: 'Verify mechanical health before teardown.' },
        { title: 'Precision Teardown', description: 'Inspect internals, bearings, valves, and timing.' },
        { title: 'Calibrated Reassembly', description: 'Assemble with clean seals, fresh fluids, and road test.' },
      ]),
      JSON.stringify([
        {
          question: 'Can you inspect oil consumption or misfire issues on German engines?',
          answer: 'Yes, we diagnose misfires, PCV/crankcase issues, injector faults, and gasket leaks across Mercedes, BMW, and Audi engines.',
        },
      ]),
      'Estimate provided after inspection',
      2
    );

    insertService.run(
      'complete-mechanical-work',
      'Complete Mechanical Work',
      'Mechanical',
      'Comprehensive mechanical inspections, suspension, brakes and scheduled maintenance for daily reliability.',
      'From routine oil and filter servicing to complex steering, braking, and suspension work, our workshop keeps European chassis tight, quiet, and predictable on Karachi roads.',
      '/src/assets/images/service_mechanical_work_1796300125268.jpg',
      JSON.stringify([
        'Scheduled oil, filter & fluid maintenance',
        'Brake pads, rotors, calipers & fluid flush',
        'Control arms, bushings, shocks & air suspension',
        'Steering rack and underbody mechanical checks',
      ]),
      JSON.stringify([
        'Maintains ride comfort and braking confidence',
        'Correct spec lubricants and OEM-grade parts',
        'Thorough underbody safety inspection',
      ]),
      JSON.stringify([
        { title: 'Underbody Inspection', description: 'Lift check of suspension, mounts, brakes, and leaks.' },
        { title: 'Parts & Approval', description: 'Confirm required components and transparent quote.' },
        { title: 'Repair & Road Test', description: 'Complete service and verify alignment and ride quality.' },
      ]),
      JSON.stringify([
        {
          question: 'Do you handle both routine servicing and major repairs?',
          answer: 'Yes, from scheduled maintenance and brake service to heavy mechanical overhauls.',
        },
      ]),
      'Custom quote per vehicle model',
      3
    );

    insertService.run(
      'transmission-drivetrain',
      'Transmission & Drivetrain',
      'Transmission',
      'Assessment, fluid servicing and mechanical support for automatic, dual-clutch and drivetrain systems.',
      'Rough shifts, drivetrain vibration, or transmission warning lights require accurate diagnostics and clean mechanical care. We service automatic gearboxes, mechatronics, mounts, and differentials.',
      '/src/assets/images/hero_audi_drivetrain_1796299437987.jpg',
      JSON.stringify([
        'Transmission fault-code & pressure diagnostics',
        'Gearbox fluid, pan & filter servicing',
        'Driveshaft, differential & axle repairs',
        'Engine and transmission mount replacement',
      ]),
      JSON.stringify([
        'Improves shift smoothness and longevity',
        'Protects expensive mechatronic assemblies',
        'Accurate diagnosis before major work',
      ]),
      JSON.stringify([
        { title: 'Road & Scan Test', description: 'Observe shift behavior and read TCU fault logs.' },
        { title: 'Mechanical Check', description: 'Inspect fluid condition, pan seals, and mounts.' },
        { title: 'Service & Adaptation', description: 'Complete repair and reset transmission adaptations.' },
      ]),
      JSON.stringify([
        {
          question: 'Do you perform transmission fluid and filter services?',
          answer: 'Yes, using manufacturer-recommended fluid specifications and proper temperature-controlled fill procedures.',
        },
      ]),
      'Quote following diagnostic check',
      4
    );

    insertService.run(
      'electrical-troubleshooting',
      'Electrical Troubleshooting',
      'Electrical',
      'Component-level electrical fault-finding, wiring inspection and sensor testing with proper instruments.',
      'European vehicles rely on complex CAN-bus networks, control units, and sensitive wiring harnesses. We trace parasitic battery drains, sensor dropouts, alternator faults, and module communication errors methodically.',
      '/src/assets/images/service_electrical_diagnostics_1796300124654.jpg',
      JSON.stringify([
        'Battery drain & charging system testing',
        'CAN-bus & module communication diagnosis',
        'Wiring harness inspection & clean repairs',
        'Alternator, starter & relay fault tracing',
      ]),
      JSON.stringify([
        'Prevents hack wiring or bypassed circuits',
        'Solves intermittent warning lights reliably',
        'Safe component-level test methodology',
      ]),
      JSON.stringify([
        { title: 'Circuit Mapping', description: 'Identify affected power, ground, and signal lines.' },
        { title: 'Load Testing', description: 'Measure voltage drop, resistance, and draw.' },
        { title: 'Clean Restoration', description: 'Repair connections cleanly and verify operation.' },
      ]),
      JSON.stringify([
        {
          question: 'Can you fix parasitic battery drain on Mercedes or BMW models?',
          answer: 'Yes, we run sleep-mode current draw tests to isolate the exact module or circuit staying awake.',
        },
      ]),
      'Diagnostic bench assessment',
      5
    );

    insertService.run(
      'european-vehicle-care',
      'European Vehicle Care',
      'Specialist',
      'Dedicated workshop care tailored specifically for Mercedes-Benz, BMW, Audi, Porsche and Volkswagen.',
      'European cars demand technicians who understand their engineering architecture. At our Bagh-e-Malir facility, every bay is organized around the specific needs of German and European automobiles.',
      '/src/assets/images/service_european_fleet_1796300125301.jpg',
      JSON.stringify([
        'Dedicated Mercedes-Benz, BMW & Audi expertise',
        'Porsche & Volkswagen mechanical support',
        'Pre-trip and seasonal multi-point inspections',
        'Clear maintenance logs & honest advice',
      ]),
      JSON.stringify([
        'Single trusted workshop in Karachi',
        'Direct communication with technical specialists',
        'Detail-driven care for daily & luxury cars',
      ]),
      JSON.stringify([
        { title: 'Consultation', description: 'Discuss vehicle history and current concerns.' },
        { title: 'Full Assessment', description: 'Combine physical and diagnostic checks.' },
        { title: 'Tailored Plan', description: 'Prioritize essential work versus preventative items.' },
      ]),
      JSON.stringify([
        {
          question: 'Which European brands do you focus on?',
          answer: 'Mercedes-Benz, BMW, Audi, Porsche, and Volkswagen are our core specialties, along with select European imports.',
        },
      ]),
      'Tailored service packages',
      6
    );

    insertService.run(
      'ecm-pcm-programming',
      'ECM / PCM Programming',
      'Programming',
      'OEM ECM & PCM coding, cloning & calibration with newly acquired bench equipment.',
      'We recently invested in dedicated, genuine ECM and PCM programming hardware to handle factory software updates, module cloning, VIN matching, and calibration for modern Mercedes-Benz, BMW, Audi, and European control units.',
      '/src/assets/images/service_ecm_programming_1796324882671.jpg',
      JSON.stringify([
        'Dedicated OEM ECM / PCM bench & OBD programming',
        'Control module cloning, EEPROM backup & VIN coding',
        'Factory firmware updates & adaptation resets',
        'Immobilizer & replacement ECU synchronization',
      ]),
      JSON.stringify([
        'Backed by new dedicated programming hardware',
        'Safe full backup before any flash operation',
        'Avoids dealership wait times in Karachi',
      ]),
      JSON.stringify([
        { title: 'Module Read & Backup', description: 'Capture full original EEPROM and flash data safely.' },
        { title: 'OEM Programming', description: 'Flash calibration, clone data, or sync replacement ECU/PCM.' },
        { title: 'Vehicle Verification', description: 'Clear faults and confirm clean start and drivability.' },
      ]),
      JSON.stringify([
        {
          question: 'Do you have dedicated equipment for ECM / PCM programming?',
          answer: 'Yes. We have recently invested in proper factory-grade ECM and PCM programming hardware for safe module coding, cloning, and calibration.',
        },
      ]),
      'Quoted per vehicle & module',
      7
    );

    insertService.run(
      'modifications-body-work',
      'Modifications & Body Work',
      'Body & Styling',
      'Custom styling, aero kits, panel alignment, denting & factory-finish bodywork.',
      'From clean OEM+ aesthetic upgrades and carbon aero fitment to precision denting, paintwork, and body panel alignment, our bodywork team maintains factory gaps and finish quality.',
      '/src/assets/images/service_modifications_bodywork_1796324882502.jpg',
      JSON.stringify([
        'OEM+ body kits, bumpers & aero component fitment',
        'Precision denting, panel alignment & restoration',
        'Color-matched paintwork & clear-coat finishing',
        'Exhaust tips, grilles & exterior trim upgrades',
      ]),
      JSON.stringify([
        'Clean factory-tight panel gaps & mounting',
        'Curated upgrades tailored to European styling',
        'Single workshop for mechanical + body work',
      ]),
      JSON.stringify([
        { title: 'Design & Fitment Plan', description: 'Review desired upgrades or body repair scope.' },
        { title: 'Prep & Alignment', description: 'Test-fit components and prep panels cleanly.' },
        { title: 'Finish & Inspection', description: 'Complete paint/fitment and inspect under bay lights.' },
      ]),
      JSON.stringify([
        {
          question: 'Can you handle both exterior modifications and accident bodywork?',
          answer: 'Yes, we perform both tasteful European styling upgrades as well as precision denting, painting, and panel restoration.',
        },
      ]),
      'Custom project estimate',
      8
    );
  }

  const projectCount = (
    db.prepare('SELECT COUNT(*) as count FROM projects').get() as { count: number }
  ).count;
  if (projectCount === 0) {
    const insertProject = db.prepare(`
      INSERT INTO projects (
        slug, title, category, vehicle_make, summary, scope, image_url,
        gallery_json, before_image_url, after_image_url, services_involved_json,
        completed_date, sort_order, published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);

    insertProject.run(
      'workshop-bay-diagnostic-calibration',
      'Workshop Bay Inspection & Mechanical Calibration',
      'Mechanical & Diagnostics',
      'European Sedan',
      'Full under-hood diagnostic inspection, cooling circuit verification, and mechanical bay servicing completed at our Bagh-e-Malir workshop.',
      'Performed full system scan, inspected mechanical accessories, replaced worn seals, and road-tested vehicle performance across Karachi traffic conditions.',
      'https://i.postimg.cc/JnGG4vnP/Whats-App-Image-2026-12-03-at-4-35-40-PM.jpg',
      JSON.stringify([
        'https://i.postimg.cc/JnGG4vnP/Whats-App-Image-2026-12-03-at-4-35-40-PM.jpg',
        'https://i.postimg.cc/ZRCCK2Rj/Whats-App-Image-2026-12-03-at-4-35-44-PM.jpg',
      ]),
      'https://i.postimg.cc/JnGG4vnP/Whats-App-Image-2026-12-03-at-4-35-40-PM.jpg',
      'https://i.postimg.cc/ZRCCK2Rj/Whats-App-Image-2026-12-03-at-4-35-44-PM.jpg',
      JSON.stringify(['Computer Diagnostics', 'Complete Mechanical Work']),
      'Karachi Workshop',
      1
    );

    insertProject.run(
      'european-engine-bay-mechanical-service',
      'Engine Bay Inspection & Cooling System Service',
      'Engine & Cooling',
      'Mercedes-Benz / German',
      'Precision engine bay inspection, fluid leak remediation, and thermal system verification for reliable daily operation in Karachi climate.',
      'Tested cooling pressure, traced minor seepage points, serviced intake components, and verified clean fault-free telemetry.',
      'https://i.postimg.cc/ZRCCK2Rj/Whats-App-Image-2026-12-03-at-4-35-44-PM.jpg',
      JSON.stringify([
        'https://i.postimg.cc/ZRCCK2Rj/Whats-App-Image-2026-12-03-at-4-35-44-PM.jpg',
        'https://i.postimg.cc/B6XXQk6p/Whats-App-Image-2026-12-03-at-4-35-50-PM.jpg',
      ]),
      'https://i.postimg.cc/ZRCCK2Rj/Whats-App-Image-2026-12-03-at-4-35-44-PM.jpg',
      'https://i.postimg.cc/B6XXQk6p/Whats-App-Image-2026-12-03-at-4-35-50-PM.jpg',
      JSON.stringify(['Engine Repair & Overhaul', 'Electrical Troubleshooting']),
      'Karachi Workshop',
      2
    );

    insertProject.run(
      'precision-suspension-brake-inspection',
      'Suspension, Steering & Chassis Care',
      'Chassis & Brakes',
      'BMW / European',
      'Comprehensive mechanical bay check covering brake hardware, suspension geometry, and drivetrain mounts.',
      'Completed lift inspection, replaced worn chassis components, torqued fasteners to spec, and verified smooth steering response.',
      'https://i.postimg.cc/B6XXQk6p/Whats-App-Image-2026-12-03-at-4-35-50-PM.jpg',
      JSON.stringify([
        'https://i.postimg.cc/B6XXQk6p/Whats-App-Image-2026-12-03-at-4-35-50-PM.jpg',
        'https://i.postimg.cc/vBccHkB0/Whats-App-Image-2026-12-03-at-4-37-53-PM.jpg',
      ]),
      'https://i.postimg.cc/B6XXQk6p/Whats-App-Image-2026-12-03-at-4-35-50-PM.jpg',
      'https://i.postimg.cc/vBccHkB0/Whats-App-Image-2026-12-03-at-4-37-53-PM.jpg',
      JSON.stringify(['Complete Mechanical Work', 'Transmission & Drivetrain']),
      'Karachi Workshop',
      3
    );

    insertProject.run(
      'german-sedan-electrical-system-overhaul',
      'Workshop Floor Diagnostics & Electrical Restore',
      'Electrical & Diagnostics',
      'Audi / Mercedes-Benz',
      'Full electrical fault-finding and module health verification performed inside our Bagh-e-Malir service facility.',
      'Diagnosed sensor signal interruption, restored factory-clean connector integrity, and cleared stored chassis fault warnings.',
      'https://i.postimg.cc/vBccHkB0/Whats-App-Image-2026-12-03-at-4-37-53-PM.jpg',
      JSON.stringify([
        'https://i.postimg.cc/vBccHkB0/Whats-App-Image-2026-12-03-at-4-37-53-PM.jpg',
        'https://i.postimg.cc/JnGG4vnP/Whats-App-Image-2026-12-03-at-4-35-40-PM.jpg',
      ]),
      'https://i.postimg.cc/vBccHkB0/Whats-App-Image-2026-12-03-at-4-37-53-PM.jpg',
      'https://i.postimg.cc/JnGG4vnP/Whats-App-Image-2026-12-03-at-4-35-40-PM.jpg',
      JSON.stringify(['Computer Diagnostics', 'Electrical Troubleshooting', 'European Vehicle Care']),
      'Karachi Workshop',
      4
    );
  }

  const testimonialCount = (
    db.prepare('SELECT COUNT(*) as count FROM testimonials').get() as { count: number }
  ).count;
  if (testimonialCount === 0) {
    const insertTest = db.prepare(`
      INSERT INTO testimonials (customer_name, vehicle, rating, review_text, image_url, service_slug, published)
      VALUES (?, ?, ?, ?, ?, ?, 1)
    `);
    insertTest.run(
      'Tariq M.',
      'Mercedes-Benz C-Class · Karachi',
      5,
      'Clear fault explanation before any work started. The diagnostic scan isolated the exact sensor fault without unnecessary part changes.',
      '',
      'computer-diagnostics'
    );
    insertTest.run(
      'Saad K.',
      'BMW 5 Series · Karachi',
      5,
      'Clean workshop discipline, transparent communication on WhatsApp, and thorough mechanical attention on every detail.',
      '',
      'complete-mechanical-work'
    );
    insertTest.run(
      'Bilal A.',
      'Audi A4 · Karachi',
      5,
      'Reliable European car specialists in Karachi. They walked through every inspection step and delivered the car smoothly on schedule.',
      '',
      'european-vehicle-care'
    );
  }

  const faqCount = (
    db.prepare('SELECT COUNT(*) as count FROM faqs').get() as { count: number }
  ).count;
  if (faqCount === 0) {
    const insertFaq = db.prepare(`
      INSERT INTO faqs (question, answer, category, sort_order, published)
      VALUES (?, ?, ?, ?, 1)
    `);
    insertFaq.run(
      'Which car brands does The Auto Lab specialize in?',
      'We focus on Mercedes-Benz, BMW, Audi, Porsche, Volkswagen, and other European vehicles requiring specialist diagnostics and mechanical care.',
      'Services',
      1
    );
    insertFaq.run(
      'Where is your workshop located in Karachi?',
      'Our workshop is located at LS-20 Block A, Bagh-e-Malir, Main Jamia Millia Road, Karachi.',
      'Location',
      2
    );
    insertFaq.run(
      'How do I book an inspection or request an estimate?',
      'You can book an appointment online through our Book a Visit page, submit a Quote Request with your vehicle details, or message us directly on WhatsApp (+92 312 8731401).',
      'Booking',
      3
    );
    insertFaq.run(
      'Do you diagnose faults before recommending repairs?',
      'Yes. Good repairs start with accurate diagnosis. We perform structured scanning and physical inspection first, then explain the issue and recommended repair clearly before proceeding.',
      'Process',
      4
    );
    insertFaq.run(
      'Can I send photos or error details when requesting a quote?',
      'Yes, our Request a Quote form lets you describe the symptoms and optionally attach a photo of your dashboard warning or vehicle area for faster review.',
      'Pricing',
      5
    );
  }
  const galleryCount = (
    db.prepare('SELECT COUNT(*) as count FROM gallery_items').get() as { count: number }
  ).count;
  if (galleryCount === 0) {
    const insertGallery = db.prepare(`
      INSERT INTO gallery_items (type, src, poster, alt, sort_order)
      VALUES (?, ?, ?, ?, ?)
    `);
    insertGallery.run(
      'image',
      'https://i.postimg.cc/JnGG4vnP/Whats-App-Image-2026-12-03-at-4-35-40-PM.jpg',
      '',
      'The Auto Lab Karachi workshop inspection',
      1
    );
    insertGallery.run(
      'image',
      'https://i.postimg.cc/ZRCCK2Rj/Whats-App-Image-2026-12-03-at-4-35-44-PM.jpg',
      '',
      'European engine bay servicing at The Auto Lab',
      2
    );
    insertGallery.run(
      'image',
      'https://i.postimg.cc/B6XXQk6p/Whats-App-Image-2026-12-03-at-4-35-50-PM.jpg',
      '',
      'Suspension and chassis bay work',
      3
    );
    insertGallery.run(
      'image',
      'https://i.postimg.cc/vBccHkB0/Whats-App-Image-2026-12-03-at-4-37-53-PM.jpg',
      '',
      'The Auto Lab workshop floor',
      4
    );
  }
}

function syncUpdatedMediaAndCopy() {
  db.prepare('UPDATE services SET image_url = ? WHERE slug = ?').run(
    '/src/assets/images/service_mechanical_work_1796300125268.jpg',
    'complete-mechanical-work'
  );
  db.prepare('UPDATE services SET image_url = ? WHERE slug = ?').run(
    '/src/assets/images/service_electrical_diagnostics_1796300124654.jpg',
    'electrical-troubleshooting'
  );
  db.prepare('UPDATE services SET image_url = ? WHERE slug = ?').run(
    '/src/assets/images/service_european_fleet_1796300125301.jpg',
    'european-vehicle-care'
  );

  // Keep hero slide copy concise and punchy across existing local DB rows
  const updateSlide = db.prepare(`
    UPDATE hero_slides
    SET eyebrow = ?, headline = ?, highlight_word = ?, description = ?,
        primary_cta_label = ?, secondary_cta_label = ?
    WHERE sort_order = ?
  `);
  updateSlide.run(
    'Karachi · Bagh-e-Malir',
    'German Cars.',
    'Expert Care.',
    'Specialist diagnostics & mechanical care in Karachi.',
    'Book Appointment',
    'Our Services',
    1
  );
  updateSlide.run(
    'OEM System Scanning',
    'Precision',
    'Diagnostics.',
    'Full module scanning & electrical fault tracing.',
    'Request Quote',
    'Diagnostics',
    2
  );
  updateSlide.run(
    'Engine · Transmission · Chassis',
    'Complete',
    'Mechanical Care.',
    'Engine overhauls, drivetrain & suspension specialists.',
    'Our Projects',
    'Contact Us',
    3
  );

  // Keep service card summaries concise for clean 2-column mobile grid display
  const updateSvcShort = db.prepare('UPDATE services SET short_description = ? WHERE slug = ?');
  updateSvcShort.run('OEM module scanning & live fault tracing.', 'computer-diagnostics');
  updateSvcShort.run('Timing service, leaks & full engine rebuilds.', 'engine-repair-overhaul');
  updateSvcShort.run('Suspension, brakes & scheduled maintenance.', 'complete-mechanical-work');
  updateSvcShort.run('Gearbox service, mechatronics & drivetrain.', 'transmission-drivetrain');
  updateSvcShort.run('Wiring repair, sensors & battery drain fixes.', 'electrical-troubleshooting');
  updateSvcShort.run('Dedicated Mercedes, BMW, Audi & Porsche care.', 'european-vehicle-care');

  // Update appointment-based hours, Sat-Thu schedule & 2:00 PM+ bay slots inside stored public_settings JSON
  const settingsRow = db
    .prepare('SELECT value FROM site_settings WHERE key = ?')
    .get('public_settings') as { value: string } | undefined;
  if (settingsRow) {
    try {
      const parsed = JSON.parse(settingsRow.value);
      parsed.hours = 'Appointment Based · Sat – Thu (Friday Off)';
      parsed.announcementItems = DEFAULT_SETTINGS.announcementItems;
      parsed.availableTimeSlots = DEFAULT_SETTINGS.availableTimeSlots;
      db.prepare('UPDATE site_settings SET value = ? WHERE key = ?').run(
        JSON.stringify(parsed),
        'public_settings'
      );
    } catch {
      // ignore malformed JSON
    }
  }

  // Ensure the 2 newly added services exist in already-seeded SQLite databases
  const insertExtraService = db.prepare(`
    INSERT OR IGNORE INTO services (
      slug, title, category, short_description, overview, image_url,
      features_json, benefits_json, process_json, faqs_json, price_note, sort_order, published
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
  `);
  insertExtraService.run(
    'ecm-pcm-programming',
    'ECM / PCM Programming',
    'Programming',
    'OEM ECM & PCM coding, cloning & calibration with newly acquired bench equipment.',
    'We recently invested in dedicated, genuine ECM and PCM programming hardware to handle factory software updates, module cloning, VIN matching, and calibration for modern Mercedes-Benz, BMW, Audi, and European control units.',
    '/src/assets/images/service_ecm_programming_1796324882671.jpg',
    JSON.stringify([
      'Dedicated OEM ECM / PCM bench & OBD programming',
      'Control module cloning, EEPROM backup & VIN coding',
      'Factory firmware updates & adaptation resets',
      'Immobilizer & replacement ECU synchronization',
    ]),
    JSON.stringify([
      'Backed by new dedicated programming hardware',
      'Safe full backup before any flash operation',
      'Avoids dealership wait times in Karachi',
    ]),
    JSON.stringify([
      { title: 'Module Read & Backup', description: 'Capture full original EEPROM and flash data safely.' },
      { title: 'OEM Programming', description: 'Flash calibration, clone data, or sync replacement ECU/PCM.' },
      { title: 'Vehicle Verification', description: 'Clear faults and confirm clean start and drivability.' },
    ]),
    JSON.stringify([
      {
        question: 'Do you have dedicated equipment for ECM / PCM programming?',
        answer: 'Yes. We have recently invested in proper factory-grade ECM and PCM programming hardware for safe module coding, cloning, and calibration.',
      },
    ]),
    'Quoted per vehicle & module',
    7
  );
  insertExtraService.run(
    'modifications-body-work',
    'Modifications & Body Work',
    'Body & Styling',
    'Custom styling, aero kits, panel alignment, denting & factory-finish bodywork.',
    'From clean OEM+ aesthetic upgrades and carbon aero fitment to precision denting, paintwork, and body panel alignment, our bodywork team maintains factory gaps and finish quality.',
    '/src/assets/images/service_modifications_bodywork_1796324882502.jpg',
    JSON.stringify([
      'OEM+ body kits, bumpers & aero component fitment',
      'Precision denting, panel alignment & restoration',
      'Color-matched paintwork & clear-coat finishing',
      'Exhaust tips, grilles & exterior trim upgrades',
    ]),
    JSON.stringify([
      'Clean factory-tight panel gaps & mounting',
      'Curated upgrades tailored to European styling',
      'Single workshop for mechanical + body work',
    ]),
    JSON.stringify([
      { title: 'Design & Fitment Plan', description: 'Review desired upgrades or body repair scope.' },
      { title: 'Prep & Alignment', description: 'Test-fit components and prep panels cleanly.' },
      { title: 'Finish & Inspection', description: 'Complete paint/fitment and inspect under bay lights.' },
    ]),
    JSON.stringify([
      {
        question: 'Can you handle both exterior modifications and accident bodywork?',
        answer: 'Yes, we perform both tasteful European styling upgrades as well as precision denting, painting, and panel restoration.',
      },
    ]),
    'Custom project estimate',
    8
  );

  // Replace placeholder label if already seeded in local db
  db.prepare(
    "UPDATE testimonials SET customer_name = 'Tariq M.' WHERE customer_name LIKE 'Client Review Placeholder%' AND vehicle LIKE 'Mercedes%'"
  ).run();
  db.prepare(
    "UPDATE testimonials SET customer_name = 'Saad K.' WHERE customer_name LIKE 'Client Review Placeholder%' AND vehicle LIKE 'BMW%'"
  ).run();
  db.prepare(
    "UPDATE testimonials SET customer_name = 'Bilal A.' WHERE customer_name LIKE 'Client Review Placeholder%' AND vehicle LIKE 'Audi%'"
  ).run();
}
