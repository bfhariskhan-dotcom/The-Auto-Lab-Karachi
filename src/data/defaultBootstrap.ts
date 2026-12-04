import type { PublicBootstrapData } from '../types';

export const DEFAULT_BOOTSTRAP_DATA: PublicBootstrapData = {
  settings: {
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
    availableTimeSlots: ['02:00 PM', '03:30 PM', '05:00 PM', '06:30 PM', '08:00 PM', '09:30 PM'],
  },
  heroSlides: [
    {
      id: 1,
      eyebrow: 'Karachi · Bagh-e-Malir',
      headline: 'German Cars.',
      highlightWord: 'Expert Care.',
      description: 'Specialist diagnostics & mechanical care in Karachi.',
      primaryCtaLabel: 'Book Appointment',
      primaryCtaHref: '/book',
      secondaryCtaLabel: 'Our Services',
      secondaryCtaHref: '/services',
      imageUrl: '/src/assets/images/hero_german_workshop_1796299437995.jpg',
      sortOrder: 1,
      published: true,
    },
    {
      id: 2,
      eyebrow: 'OEM System Scanning',
      headline: 'Precision',
      highlightWord: 'Diagnostics.',
      description: 'Full module scanning & electrical fault tracing.',
      primaryCtaLabel: 'Request Quote',
      primaryCtaHref: '/quote',
      secondaryCtaLabel: 'Diagnostics',
      secondaryCtaHref: '/services/computer-diagnostics',
      imageUrl: '/src/assets/images/hero_computer_diagnostics_1796299439248.jpg',
      sortOrder: 2,
      published: true,
    },
    {
      id: 3,
      eyebrow: 'Engine · Transmission · Chassis',
      headline: 'Complete',
      highlightWord: 'Mechanical Care.',
      description: 'Engine overhauls, drivetrain & suspension specialists.',
      primaryCtaLabel: 'Our Projects',
      primaryCtaHref: '/projects',
      secondaryCtaLabel: 'Contact Us',
      secondaryCtaHref: '/contact',
      imageUrl: '/src/assets/images/hero_audi_drivetrain_1796299437987.jpg',
      sortOrder: 3,
      published: true,
    },
  ],
  services: [
    {
      id: 1,
      slug: 'computer-diagnostics',
      title: 'Computer Diagnostics',
      category: 'Diagnostics',
      shortDescription: 'OEM module scanning & live fault tracing.',
      overview:
        'Modern Mercedes-Benz, BMW, Audi, and Porsche models rely on interconnected control modules. Our computerized diagnostic workflow reads fault memory, monitors live sensor streams, and pinpoints root causes before replacing parts.',
      imageUrl: '/src/assets/images/hero_computer_diagnostics_1796299439248.jpg',
      features: [
        'Full vehicle ECU, TCU & ABS module scan',
        'Live data stream and actuator testing',
        'Check-engine, airbag and chassis fault tracing',
        'Pre-purchase European vehicle health inspection',
      ],
      benefits: [
        'Eliminates trial-and-error part replacement',
        'Clear fault report explained in plain language',
        'Supports Mercedes, BMW, Audi, VW & Porsche',
      ],
      processSteps: [
        { title: 'Initial Scan', description: 'Connect OEM-grade scanner across all control units.' },
        { title: 'Live Verification', description: 'Test suspect sensors, actuators, and wiring under load.' },
        { title: 'Clear Report', description: 'Review findings and exact repair options with you.' },
      ],
      faqs: [
        {
          question: 'How long does a full computerized diagnostic scan take?',
          answer:
            'Standard multi-module scans and initial verification typically take 45 to 90 minutes depending on the symptoms.',
        },
        {
          question: 'Do you explain the fault codes before starting repairs?',
          answer:
            'Yes. We walk you through the findings and obtain your approval before any mechanical or electrical work proceeds.',
        },
      ],
      priceNote: 'Inspection fee confirmed on booking',
      published: true,
      sortOrder: 1,
    },
    {
      id: 2,
      slug: 'engine-repair-overhaul',
      title: 'Engine Repair & Overhaul',
      category: 'Engine',
      shortDescription: 'Timing service, leaks & full engine rebuilds.',
      overview:
        'Whether addressing oil leaks, timing chain wear, cooling system failures, or complete engine rebuilds, The Auto Lab treats European powertrains with strict torque specs and clean assembly discipline.',
      imageUrl: '/src/assets/images/service_engine_overhaul_1796299437243.jpg',
      features: [
        'Timing chain, tensioner & cam phaser service',
        'Cylinder head, gasket & valve cover sealing',
        'Turbocharger, intercooler & cooling system repairs',
        'Complete engine rebuilds to factory tolerances',
      ],
      benefits: [
        'Restores smooth power delivery and compression',
        'Prevents recurring oil and coolant leaks',
        'Detailed parts breakdown prior to assembly',
      ],
      processSteps: [
        { title: 'Compression & Leak Check', description: 'Verify mechanical health before teardown.' },
        { title: 'Precision Teardown', description: 'Inspect internals, bearings, valves, and timing.' },
        { title: 'Calibrated Reassembly', description: 'Assemble with clean seals, fresh fluids, and road test.' },
      ],
      faqs: [
        {
          question: 'Can you inspect oil consumption or misfire issues on German engines?',
          answer:
            'Yes, we diagnose misfires, PCV/crankcase issues, injector faults, and gasket leaks across Mercedes, BMW, and Audi engines.',
        },
      ],
      priceNote: 'Estimate provided after inspection',
      published: true,
      sortOrder: 2,
    },
    {
      id: 3,
      slug: 'complete-mechanical-work',
      title: 'Complete Mechanical Work',
      category: 'Mechanical',
      shortDescription: 'Suspension, brakes & scheduled maintenance.',
      overview:
        'From routine oil and filter servicing to complex steering, braking, and suspension work, our workshop keeps European chassis tight, quiet, and predictable on Karachi roads.',
      imageUrl: '/src/assets/images/service_mechanical_work_1796300125268.jpg',
      features: [
        'Scheduled oil, filter & fluid maintenance',
        'Brake pads, rotors, calipers & fluid flush',
        'Control arms, bushings, shocks & air suspension',
        'Steering rack and underbody mechanical checks',
      ],
      benefits: [
        'Maintains ride comfort and braking confidence',
        'Correct spec lubricants and OEM-grade parts',
        'Thorough underbody safety inspection',
      ],
      processSteps: [
        { title: 'Underbody Inspection', description: 'Lift check of suspension, mounts, brakes, and leaks.' },
        { title: 'Parts & Approval', description: 'Confirm required components and transparent quote.' },
        { title: 'Repair & Road Test', description: 'Complete service and verify alignment and ride quality.' },
      ],
      faqs: [
        {
          question: 'Do you handle both routine servicing and major repairs?',
          answer: 'Yes, from scheduled maintenance and brake service to heavy mechanical overhauls.',
        },
      ],
      priceNote: 'Custom quote per vehicle model',
      published: true,
      sortOrder: 3,
    },
    {
      id: 4,
      slug: 'transmission-drivetrain',
      title: 'Transmission & Drivetrain',
      category: 'Transmission',
      shortDescription: 'Gearbox service, mechatronics & drivetrain.',
      overview:
        'Rough shifts, drivetrain vibration, or transmission warning lights require accurate diagnostics and clean mechanical care. We service automatic gearboxes, mechatronics, mounts, and differentials.',
      imageUrl: '/src/assets/images/hero_audi_drivetrain_1796299437987.jpg',
      features: [
        'Transmission fault-code & pressure diagnostics',
        'Gearbox fluid, pan & filter servicing',
        'Driveshaft, differential & axle repairs',
        'Engine and transmission mount replacement',
      ],
      benefits: [
        'Improves shift smoothness and longevity',
        'Protects expensive mechatronic assemblies',
        'Accurate diagnosis before major work',
      ],
      processSteps: [
        { title: 'Road & Scan Test', description: 'Observe shift behavior and read TCU fault logs.' },
        { title: 'Mechanical Check', description: 'Inspect fluid condition, pan seals, and mounts.' },
        { title: 'Service & Adaptation', description: 'Complete repair and reset transmission adaptations.' },
      ],
      faqs: [
        {
          question: 'Do you perform transmission fluid and filter services?',
          answer:
            'Yes, using manufacturer-recommended fluid specifications and proper temperature-controlled fill procedures.',
        },
      ],
      priceNote: 'Quote following diagnostic check',
      published: true,
      sortOrder: 4,
    },
    {
      id: 5,
      slug: 'electrical-troubleshooting',
      title: 'Electrical Troubleshooting',
      category: 'Electrical',
      shortDescription: 'Wiring repair, sensors & battery drain fixes.',
      overview:
        'European vehicles rely on complex CAN-bus networks, control units, and sensitive wiring harnesses. We trace parasitic battery drains, sensor dropouts, alternator faults, and module communication errors methodically.',
      imageUrl: '/src/assets/images/service_electrical_diagnostics_1796300124654.jpg',
      features: [
        'Battery drain & charging system testing',
        'CAN-bus & module communication diagnosis',
        'Wiring harness inspection & clean repairs',
        'Alternator, starter & relay fault tracing',
      ],
      benefits: [
        'Prevents hack wiring or bypassed circuits',
        'Solves intermittent warning lights reliably',
        'Safe component-level test methodology',
      ],
      processSteps: [
        { title: 'Circuit Mapping', description: 'Identify affected power, ground, and signal lines.' },
        { title: 'Load Testing', description: 'Measure voltage drop, resistance, and draw.' },
        { title: 'Clean Restoration', description: 'Repair connections cleanly and verify operation.' },
      ],
      faqs: [
        {
          question: 'Can you fix parasitic battery drain on Mercedes or BMW models?',
          answer:
            'Yes, we run sleep-mode current draw tests to isolate the exact module or circuit staying awake.',
        },
      ],
      priceNote: 'Diagnostic bench assessment',
      published: true,
      sortOrder: 5,
    },
    {
      id: 6,
      slug: 'european-vehicle-care',
      title: 'European Vehicle Care',
      category: 'Specialist',
      shortDescription: 'Dedicated Mercedes, BMW, Audi & Porsche care.',
      overview:
        'European cars demand technicians who understand their engineering architecture. At our Bagh-e-Malir facility, every bay is organized around the specific needs of German and European automobiles.',
      imageUrl: '/src/assets/images/service_european_fleet_1796300125301.jpg',
      features: [
        'Dedicated Mercedes-Benz, BMW & Audi expertise',
        'Porsche & Volkswagen mechanical support',
        'Pre-trip and seasonal multi-point inspections',
        'Clear maintenance logs & honest advice',
      ],
      benefits: [
        'Single trusted workshop in Karachi',
        'Direct communication with technical specialists',
        'Detail-driven care for daily & luxury cars',
      ],
      processSteps: [
        { title: 'Consultation', description: 'Discuss vehicle history and current concerns.' },
        { title: 'Full Assessment', description: 'Combine physical and diagnostic checks.' },
        { title: 'Tailored Plan', description: 'Prioritize essential work versus preventative items.' },
      ],
      faqs: [
        {
          question: 'Which European brands do you focus on?',
          answer:
            'Mercedes-Benz, BMW, Audi, Porsche, and Volkswagen are our core specialties, along with select European imports.',
        },
      ],
      priceNote: 'Tailored service packages',
      published: true,
      sortOrder: 6,
    },
    {
      id: 7,
      slug: 'ecm-pcm-programming',
      title: 'ECM / PCM Programming',
      category: 'Programming',
      shortDescription: 'OEM ECM & PCM coding, cloning & calibration with newly acquired bench equipment.',
      overview:
        'We recently invested in dedicated, genuine ECM and PCM programming hardware to handle factory software updates, module cloning, VIN matching, and calibration for modern Mercedes-Benz, BMW, Audi, and European control units.',
      imageUrl: '/src/assets/images/service_ecm_programming_1796324882671.jpg',
      features: [
        'Dedicated OEM ECM / PCM bench & OBD programming',
        'Control module cloning, EEPROM backup & VIN coding',
        'Factory firmware updates & adaptation resets',
        'Immobilizer & replacement ECU synchronization',
      ],
      benefits: [
        'Backed by new dedicated programming hardware',
        'Safe full backup before any flash operation',
        'Avoids dealership wait times in Karachi',
      ],
      processSteps: [
        { title: 'Module Read & Backup', description: 'Capture full original EEPROM and flash data safely.' },
        { title: 'OEM Programming', description: 'Flash calibration, clone data, or sync replacement ECU/PCM.' },
        { title: 'Vehicle Verification', description: 'Clear faults and confirm clean start and drivability.' },
      ],
      faqs: [
        {
          question: 'Do you have dedicated equipment for ECM / PCM programming?',
          answer:
            'Yes. We have recently invested in proper factory-grade ECM and PCM programming hardware for safe module coding, cloning, and calibration.',
        },
      ],
      priceNote: 'Quoted per vehicle & module',
      published: true,
      sortOrder: 7,
    },
    {
      id: 8,
      slug: 'modifications-body-work',
      title: 'Modifications & Body Work',
      category: 'Body & Styling',
      shortDescription: 'Custom styling, aero kits, panel alignment, denting & factory-finish bodywork.',
      overview:
        'From clean OEM+ aesthetic upgrades and carbon aero fitment to precision denting, paintwork, and body panel alignment, our bodywork team maintains factory gaps and finish quality.',
      imageUrl: '/src/assets/images/service_modifications_bodywork_1796324882502.jpg',
      features: [
        'OEM+ body kits, bumpers & aero component fitment',
        'Precision denting, panel alignment & restoration',
        'Color-matched paintwork & clear-coat finishing',
        'Exhaust tips, grilles & exterior trim upgrades',
      ],
      benefits: [
        'Clean factory-tight panel gaps & mounting',
        'Curated upgrades tailored to European styling',
        'Single workshop for mechanical + body work',
      ],
      processSteps: [
        { title: 'Design & Fitment Plan', description: 'Review desired upgrades or body repair scope.' },
        { title: 'Prep & Alignment', description: 'Test-fit components and prep panels cleanly.' },
        { title: 'Finish & Inspection', description: 'Complete paint/fitment and inspect under bay lights.' },
      ],
      faqs: [
        {
          question: 'Can you handle both exterior modifications and accident bodywork?',
          answer:
            'Yes, we perform both tasteful European styling upgrades as well as precision denting, painting, and panel restoration.',
        },
      ],
      priceNote: 'Custom project estimate',
      published: true,
      sortOrder: 8,
    },
  ],
  projects: [
    {
      id: 1,
      slug: 'workshop-bay-diagnostic-calibration',
      title: 'Workshop Bay Inspection & Mechanical Calibration',
      category: 'Mechanical & Diagnostics',
      vehicleMake: 'European Sedan',
      summary:
        'Full under-hood diagnostic inspection, cooling circuit verification, and mechanical bay servicing completed at our Bagh-e-Malir workshop.',
      scope:
        'Performed full system scan, inspected mechanical accessories, replaced worn seals, and road-tested vehicle performance across Karachi traffic conditions.',
      imageUrl: 'https://i.postimg.cc/JnGG4vnP/Whats-App-Image-2026-12-03-at-4-35-40-PM.jpg',
      gallery: [
        'https://i.postimg.cc/JnGG4vnP/Whats-App-Image-2026-12-03-at-4-35-40-PM.jpg',
        'https://i.postimg.cc/ZRCCK2Rj/Whats-App-Image-2026-12-03-at-4-35-44-PM.jpg',
      ],
      beforeImageUrl: 'https://i.postimg.cc/JnGG4vnP/Whats-App-Image-2026-12-03-at-4-35-40-PM.jpg',
      afterImageUrl: 'https://i.postimg.cc/ZRCCK2Rj/Whats-App-Image-2026-12-03-at-4-35-44-PM.jpg',
      servicesInvolved: ['Computer Diagnostics', 'Complete Mechanical Work'],
      completedDate: 'Karachi Workshop',
      published: true,
      sortOrder: 1,
    },
    {
      id: 2,
      slug: 'european-engine-bay-mechanical-service',
      title: 'Engine Bay Inspection & Cooling System Service',
      category: 'Engine & Cooling',
      vehicleMake: 'Mercedes-Benz / German',
      summary:
        'Precision engine bay inspection, fluid leak remediation, and thermal system verification for reliable daily operation in Karachi climate.',
      scope:
        'Tested cooling pressure, traced minor seepage points, serviced intake components, and verified clean fault-free telemetry.',
      imageUrl: 'https://i.postimg.cc/ZRCCK2Rj/Whats-App-Image-2026-12-03-at-4-35-44-PM.jpg',
      gallery: [
        'https://i.postimg.cc/ZRCCK2Rj/Whats-App-Image-2026-12-03-at-4-35-44-PM.jpg',
        'https://i.postimg.cc/B6XXQk6p/Whats-App-Image-2026-12-03-at-4-35-50-PM.jpg',
      ],
      beforeImageUrl: 'https://i.postimg.cc/ZRCCK2Rj/Whats-App-Image-2026-12-03-at-4-35-44-PM.jpg',
      afterImageUrl: 'https://i.postimg.cc/B6XXQk6p/Whats-App-Image-2026-12-03-at-4-35-50-PM.jpg',
      servicesInvolved: ['Engine Repair & Overhaul', 'Electrical Troubleshooting'],
      completedDate: 'Karachi Workshop',
      published: true,
      sortOrder: 2,
    },
    {
      id: 3,
      slug: 'precision-suspension-brake-inspection',
      title: 'Suspension, Steering & Chassis Care',
      category: 'Chassis & Brakes',
      vehicleMake: 'BMW / European',
      summary:
        'Comprehensive mechanical bay check covering brake hardware, suspension geometry, and drivetrain mounts.',
      scope:
        'Completed lift inspection, replaced worn chassis components, torqued fasteners to spec, and verified smooth steering response.',
      imageUrl: 'https://i.postimg.cc/B6XXQk6p/Whats-App-Image-2026-12-03-at-4-35-50-PM.jpg',
      gallery: [
        'https://i.postimg.cc/B6XXQk6p/Whats-App-Image-2026-12-03-at-4-35-50-PM.jpg',
        'https://i.postimg.cc/vBccHkB0/Whats-App-Image-2026-12-03-at-4-37-53-PM.jpg',
      ],
      beforeImageUrl: 'https://i.postimg.cc/B6XXQk6p/Whats-App-Image-2026-12-03-at-4-35-50-PM.jpg',
      afterImageUrl: 'https://i.postimg.cc/vBccHkB0/Whats-App-Image-2026-12-03-at-4-37-53-PM.jpg',
      servicesInvolved: ['Complete Mechanical Work', 'Transmission & Drivetrain'],
      completedDate: 'Karachi Workshop',
      published: true,
      sortOrder: 3,
    },
    {
      id: 4,
      slug: 'german-sedan-electrical-system-overhaul',
      title: 'Workshop Floor Diagnostics & Electrical Restore',
      category: 'Electrical & Diagnostics',
      vehicleMake: 'Audi / Mercedes-Benz',
      summary:
        'Full electrical fault-finding and module health verification performed inside our Bagh-e-Malir service facility.',
      scope:
        'Diagnosed sensor signal interruption, restored factory-clean connector integrity, and cleared stored chassis fault warnings.',
      imageUrl: 'https://i.postimg.cc/vBccHkB0/Whats-App-Image-2026-12-03-at-4-37-53-PM.jpg',
      gallery: [
        'https://i.postimg.cc/vBccHkB0/Whats-App-Image-2026-12-03-at-4-37-53-PM.jpg',
        'https://i.postimg.cc/JnGG4vnP/Whats-App-Image-2026-12-03-at-4-35-40-PM.jpg',
      ],
      beforeImageUrl: 'https://i.postimg.cc/vBccHkB0/Whats-App-Image-2026-12-03-at-4-37-53-PM.jpg',
      afterImageUrl: 'https://i.postimg.cc/JnGG4vnP/Whats-App-Image-2026-12-03-at-4-35-40-PM.jpg',
      servicesInvolved: ['Computer Diagnostics', 'Electrical Troubleshooting', 'European Vehicle Care'],
      completedDate: 'Karachi Workshop',
      published: true,
      sortOrder: 4,
    },
  ],
  testimonials: [
    {
      id: 1,
      customerName: 'Tariq M.',
      vehicle: 'Mercedes-Benz C-Class · Karachi',
      rating: 5,
      reviewText:
        'Clear fault explanation before any work started. The diagnostic scan isolated the exact sensor fault without unnecessary part changes.',
      imageUrl: '',
      serviceSlug: 'computer-diagnostics',
      published: true,
    },
    {
      id: 2,
      customerName: 'Saad K.',
      vehicle: 'BMW 5 Series · Karachi',
      rating: 5,
      reviewText:
        'Clean workshop discipline, transparent communication on WhatsApp, and thorough mechanical attention on every detail.',
      imageUrl: '',
      serviceSlug: 'complete-mechanical-work',
      published: true,
    },
    {
      id: 3,
      customerName: 'Bilal A.',
      vehicle: 'Audi A4 · Karachi',
      rating: 5,
      reviewText:
        'Reliable European car specialists in Karachi. They walked through every inspection step and delivered the car smoothly on schedule.',
      imageUrl: '',
      serviceSlug: 'european-vehicle-care',
      published: true,
    },
  ],
  faqs: [
    {
      id: 1,
      question: 'Which car brands does The Auto Lab specialize in?',
      answer:
        'We focus on Mercedes-Benz, BMW, Audi, Porsche, Volkswagen, and other European vehicles requiring specialist diagnostics and mechanical care.',
      category: 'Services',
      sortOrder: 1,
      published: true,
    },
    {
      id: 2,
      question: 'Where is your workshop located in Karachi?',
      answer: 'Our workshop is located at LS-20 Block A, Bagh-e-Malir, Main Jamia Millia Road, Karachi.',
      category: 'Location',
      sortOrder: 2,
      published: true,
    },
    {
      id: 3,
      question: 'How do I book an inspection or request an estimate?',
      answer:
        'You can book an appointment online through our Book a Visit page, submit a Quote Request with your vehicle details, or message us directly on WhatsApp (+92 312 8731401).',
      category: 'Booking',
      sortOrder: 3,
      published: true,
    },
    {
      id: 4,
      question: 'Do you diagnose faults before recommending repairs?',
      answer:
        'Yes. Good repairs start with accurate diagnosis. We perform structured scanning and physical inspection first, then explain the issue and recommended repair clearly before proceeding.',
      category: 'Process',
      sortOrder: 4,
      published: true,
    },
    {
      id: 5,
      question: 'Can I send photos or error details when requesting a quote?',
      answer:
        'Yes, our Request a Quote form lets you describe the symptoms and optionally attach a photo of your dashboard warning or vehicle area for faster review.',
      category: 'Pricing',
      sortOrder: 5,
      published: true,
    },
  ],
};
