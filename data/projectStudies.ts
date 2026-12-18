import type { ProjectData, ProjectStudy } from '@/types/project'

type Study = Pick<ProjectData, 'slug' | 'title' | 'tagline' | 'tags' | 'role' | 'previewVideo'> & {
  coverImage?: string
  overview: string
  study: ProjectStudy
}

function project({ overview, ...data }: Study & Pick<ProjectData, 'category' | 'categories' | 'status' | 'date' | 'featured'>): ProjectData {
  return {
    ...data,
    coverImage: data.coverImage ?? data.study.figures[0].src,
    images: [],
    summary: overview,
    sections: { overview },
    links: [],
  }
}

export const hetra = project({
  slug: 'hetra',
  title: 'HETRA',
  tagline: 'HETRA aims to let an operator feel how firmly a remote robot grips an object. I lead electrical and mechanical design for the wearable exoskeleton.',
  coverImage: '/assets/projects/hetra/teleoperation.jpg',
  previewVideo: {
    src: '/assets/projects/hetra/teleoperation.mp4',
    alt: 'Teleoperation reference showing a gloved operator controlling a robot hand near a ball.',
    label: 'Reference footage',
  },
  category: 'robotics',
  categories: ['robotics', 'embedded'],
  tags: ['BLDC', 'Haptics', 'Altium Designer', 'Mechanical CAD'],
  date: 'Apr 2026 – Present',
  status: 'Ongoing',
  featured: true,
  role: 'Haptic Rendering Exoskeleton Lead, UBC Open Robotics',
  overview:
    'Try picking up an egg through a camera feed. You can see the gripper touch the shell, but how much harder can you squeeze? That’s the part of teleoperation I’m working on with UBC Open Robotics. When the robot touches something, I want you to feel it in your fingers.' +
    '\n\n' +
    'We’re starting with one finger and one moving joint. In our design, a magnetic encoder tracks how far you close your finger and the robot’s gripper follows. The gripper sends its measured force back, and a direct-drive BLDC motor pushes against your finger through a linkage. The tricky part is getting that same mechanism to feel almost weightless right up until contact.',
  study: {
    heading: 'HETRA · Haptic Rendering Exoskeleton',
    figures: [{
      src: '/assets/projects/hetra/system.webp',
      alt: 'The robot arm and force-sensing gripper are on the left. On the right, motion tracking and a finger exoskeleton send arm and finger positions and receive grip force. The lower path carries video and telemetry.',
      caption: 'HETRA system design. Motion commands travel to the robot and grip force travels back. The photos and card footage are design references.',
    }],
    contributions: [
      'I lead the electrical and mechanical work on our 12-person exoskeleton team and coordinate integration with the arm, tracking and gripper teams.',
      'I review motor control and sensor integration with the firmware co-lead.',
    ],
    design: [
      {
        title: 'From wrist motion to grip force',
        text: [
          'Motion tracking combines depth camera data with wrist orientation from an inertial sensor.',
          'The arm controller converts the target wrist position and orientation into commands for the six robot joints.',
          'A separate finger position signal tells the gripper how far to close. Force sensors at the gripper measure contact with the object.',
          'The proposed system uses ROS 2 for arm tracking and a separate serial link for finger position and grip force. A video feed gives the operator a second way to judge contact.',
        ],
      },
      {
        title: 'Mechanical design',
        text: 'The first version uses a single moving joint, like a pair of forceps. A direct-drive motor applies resistance to the finger through the linkage. With no contact at the gripper, the design goal is to keep drag low enough that the operator barely feels the mechanism. A physical stop limits its travel.',
      },
      {
        title: 'Electrical design',
        text: 'The proposed DRV8316 driver powers the three motor phases. An inline current sensor and external converter let the controller monitor motor current, while a magnetic encoder tracks the shaft angle. These signals serve different purposes. The angle tells the robot how far to close, and current feedback helps regulate the resisting torque.',
      },
      {
        title: 'Firmware and integration',
        text: 'The wearable needs to turn a force reading into a motor command while the finger is moving. If feedback arrives late, the operator could keep squeezing after contact. The team plans to test the motor with a manually supplied force signal first, then substitute live measurements from the gripper.',
      },
      {
        title: 'Why the GL40?',
        text: 'Rated and peak torque made up 60% of our score, yet the GL40’s smaller size, lower weight and lower price put it just ahead of the AK40-10, 4.05 to 4.00.',
      },
    ],
    testing: [
      {
        title: 'Phase 1 · Independent prototypes',
        text: 'We’re starting schematic capture in Altium and mechanical CAD. The firmware team has a SimpleFOC Mini and a BLDC motor for bench experiments. We selected the CubeMars GL40 KV70 and DRV8316 for the wearable and still need to purchase both.',
      },
      {
        title: 'Phase 2 · Close the loop',
        text: 'Once the subsystems work independently, the next test is to send actual finger position to the gripper and return its measured force. The team plans to compare operator and robot motion at different speeds and check how accurately the arm reaches a target position and angle.',
      },
      {
        title: 'Planned demonstration',
        text: 'Can an operator tell two stiffnesses apart, place an object accurately or handle it with limited vision? The proposal sets an initial target of moving and releasing a delicate object without dropping or crushing it in at least 20% of trials. We also want to compare completion time with and without force feedback. These tests are still ahead.',
      },
    ],
    captures: {
      section: 'design',
      label: 'Finger mechanism and feedback paths',
      figures: [{
        src: '/assets/projects/hetra/finger-mechanism.webp',
        alt: 'An ESP32 controls a DRV8316 driver and GL40 motor. An encoder reports shaft position and a sensor reports motor current. The motor drives one finger joint directly, with a mechanical stop limiting travel.',
        caption: 'Detail from the November 2026 hardware design. The encoder tracks finger position and a mechanical stop limits travel. The photos show reference designs.',
      }],
    },
  },
})

export const anyload = project({
  slug: 'anyload',
  title: 'Anyload',
  tagline: 'A network of battery-powered scales sends weight readings over LoRa. One receiver lets an operator monitor and configure scales spread across a site.',
  category: 'pcb',
  categories: ['pcb', 'embedded'],
  tags: ['STM32', 'LoRa', 'Altium Designer', 'Analog sensing'],
  date: 'Sept 2026 – Present',
  status: 'Ongoing',
  featured: true,
  role: 'Electronics design, UBC capstone team',
  overview:
    'A scale can spend all day weighing exactly the same thing and still run down its battery. The load cell draws current for as long as its bridge has power, even if the microcontroller is asleep. That little detail matters when you’re aiming for 30 days between charges across at least eight wireless scales.' +
    '\n\n' +
    'For our UBC capstone, I’m working out how briefly we can power the bridge and still get a stable reading. Each STM32 node has to wait for the signal to settle, read it through a 24-bit converter and switch the bridge off again. Even the radio needs a little extra time awake. After sending the weight over LoRa, it has to listen in case someone at the receiver just pressed tare.',
  study: {
    heading: 'Anyload · Long-range wireless weighing',
    figures: [{
      src: '/assets/projects/anyload/system.webp',
      alt: 'At each scale, a remote node powers the load cell, samples it and sends the reading over LoRa. The receiver displays the reading and sends zero, tare and configuration commands back to the node.',
      caption: 'Proposed weighing system. Each remote node switches off the load cell between readings. The central receiver collects readings and relays commands from the operator.',
    }],
    contributions: [
      'I’m designing custom STM32 boards in Altium to combine sensitive analog measurements, radio communication and power regulation.',
      'I model how regulator efficiency, load-cell excitation and the time between readings affect battery life.',
    ],
    design: [
      {
        title: 'Electrical design',
        text: 'A load cell turns force into a small differential voltage. A 24-bit converter digitizes that voltage for the STM32. The board has to supply the analog front end with a quiet voltage while the radio draws bursts of current during transmission.',
      },
      {
        title: 'Firmware and radio',
        text: 'A timer wakes the node to sample the load cell. If a report is due, the node sends its identifier, weight and status, then opens a short window for a command. The receiver can request a zero or tare operation and check for a reply. Between reports the node can cache readings and return to sleep.',
      },
      {
        title: 'Power between readings',
        text: 'The load cell draws current whenever its bridge is energized. Turning off excitation between readings cuts that drain. The node must switch it back on early enough for the measurement to settle, so the power budget includes that waiting time.',
      },
    ],
    testing: [
      {
        title: 'Design targets',
        text: 'We’re targeting at least eight nodes per receiver, a radio range of at least 1 km and 30 days of battery life. Field tests are still needed to verify all three.',
      },
      {
        title: 'What to verify',
        text: 'The power estimate depends on how long each node spends measuring, transmitting, listening and sleeping. Measuring current in each state would show whether the battery budget holds. A range test also has to check the return path, since receiving weight data alone cannot confirm that a tare command reached the scale.',
      },
    ],
  },
})

function lab(data: Study) {
  return project({
    category: 'power-electronics',
    status: 'Complete',
    date: '2026',
    featured: false,
    ...data,
  })
}

export const powerElectronics = [
  lab({
    slug: 'ac-dc-rectifiers',
    title: 'AC–DC rectifiers and power quality',
    tagline: 'A bridge rectifier turns AC into DC. Adding a capacitor smooths the output but makes the supply deliver current in short bursts.',
    tags: ['Diode bridge', 'FFT', 'PSIM', 'Oscilloscope'],
    role: 'Circuit setup and oscilloscope measurements',
    overview:
      'The usual trick for smoothing the output of a diode bridge is to put a capacitor across the load. For this ELEC 451 lab, I had a current probe on the AC side of the bridge. That’s where things got interesting. With just a resistor, the current followed the 60 Hz supply voltage. Once we added the capacitor, most of that sine wave disappeared.' +
      '\n\n' +
      'What was left was a series of sharp pulses. The capacitor kept the load going between peaks, and the bridge had only a brief window to put that charge back. Our scope measurements put total harmonic distortion in the input current at 3.78% with the resistor alone and 166.5% with the capacitor. That smooth DC output cost us quite a bit on the AC side.',
    study: {
      figures: [
        {
          src: '/assets/projects/ac-dc-rectifiers/resistive.webp',
          label: 'Resistive load',
          alt: 'The current probe on channel 4 shows nearly sinusoidal input current at about 60 Hz.',
          caption: 'Measured at 100 mA/div and 4 ms/div. Input current was 144 mA peak to peak with 3.78% THD.',
        },
        {
          src: '/assets/projects/ac-dc-rectifiers/capacitive.webp',
          label: 'Capacitor filter',
          alt: 'The channel 4 current probe shows brief charging pulses separated by intervals of almost zero current.',
          caption: 'Measured at 500 mA/div and 4 ms/div. Input current rose to 1.4 A peak to peak with 166.5% THD.',
        },
      ],
      contributions: [
        'I modelled resistive, capacitor-filtered and LC-filtered bridges in PSIM.',
        'I led the circuit setup and used a four-channel scope to capture voltage, current and instantaneous power. I read the current harmonics from the FFT.',
      ],
      design: [{
        title: 'Electrical design',
        text: 'The bridge directs both halves of the AC waveform through the load in the same direction. With the capacitor connected across the load, the diodes conduct only when the rectified supply exceeds the capacitor voltage by enough to turn them on.',
      }],
      testing: [{
        title: 'Comparing current waveforms',
        text: 'The scope traces use the same time base but different current scales. The resistive load drew 50.97 mA RMS. With the capacitor, the current probe showed 180.8 mA RMS. We compared the RMS values of the harmonics with the 60 Hz fundamental to calculate total harmonic distortion (THD).',
      }, {
        title: 'Why the peaks matter',
        text: 'Between peaks the capacitor supplies the load. The bridge has less time to replenish that charge, so it draws larger pulses. Our measured power factor dropped from 0.948 to 0.374.',
      }],
      reportPages: '43, 47–48, 50 and 54–55',
    },
  }),
  lab({
    slug: 'buck-boost-converters',
    title: 'Buck and boost converters',
    tagline: 'Two switching converters target 12 V from opposite directions. The buck steps down from 24 V, while the simulated boost steps up from 5 V.',
    tags: ['PWM', 'Magnetics', 'PSIM', 'Oscilloscope'],
    role: 'Converter simulation and buck hardware testing',
    overview:
      'We took two routes to 12 V in this lab. I simulated a boost converter starting at 5 V and a buck starting at 24 V. On the bench, our buck delivered 12.00 V into a 50 Ω load. If all I’d checked was the output voltage, I’d have missed the most interesting part of the lab.' +
      '\n\n' +
      'At 50 kHz, our hand-wound 2.73 mH inductor should have given us about 44 mA of peak-to-peak ripple. We measured 1.18 A, nearly 27 times as much, even though the average current was within 7 mA of our prediction. The sharp rise near each peak made us suspect the ferrite core was saturating. We’d need to measure the inductance under load to know for sure.',
    study: {
      figures: [{
        src: '/assets/projects/buck-boost-converters/buck.webp',
        alt: 'The channel 4 current probe shows sharp, repeating peaks in the buck inductor current around a mean of 246.5 mA.',
        caption: 'Buck test at a nominal 50 kHz. The channel 4 current probe measured 1.18 A of peak-to-peak ripple against a calculated 44 mA. The scope scales are 500 mA/div and 20 µs/div.',
      }],
      contributions: [
        'I modelled a 24 V to 12 V buck and a 5 V to 12 V boost in PSIM, varying the switching frequency from 50 to 200 kHz.',
        'I led testing of the buck with a hand-wound ferrite inductor, set up PWM and synchronized the scope captures.',
      ],
      design: [{
        title: 'Where the energy goes',
        text: 'In a buck converter, the switch connects the supply to the inductor for part of each cycle. Current keeps flowing through the load while the switch is off. In a boost converter the inductor stores energy while the switch is on, then releases it into the output at a higher voltage.',
      }, {
        title: 'Predicting the buck ripple',
        text: 'At 50 kHz, a 50% duty cycle gives a 10 µs on-time. With 24 V in and 12 V out, the inductor sees about 12 V during that interval. Dividing voltage times on-time by the nominal 2.73 mH inductance gives a predicted 44 mA rise in current.',
      }],
      testing: [{
        title: 'Checking the switching conditions',
        text: 'The scope measured 50.4 kHz and 50.75% duty cycle. The inductor voltage alternated between approximately +12 V and −12 V. The 50 Ω load implied a mean current of 240 mA, close to the measured 246.5 mA.',
      }, {
        title: 'What the average hid',
        text: 'Current rose sharply near the peaks instead of following the expected linear ramp. Core saturation could have reduced the inductance at high current. We would need to measure inductance under bias to confirm that explanation.',
      }],
      captures: {
        section: 'testing',
        label: 'Boost simulation',
        figures: [
          { src: '/assets/projects/buck-boost-converters/boost.webp', alt: 'PSIM boost output voltage repeatedly charges and discharges around 11.78 V.', caption: 'Boost simulation · At 50 kHz, a 5 V input produced a mean output of 11.78 V with about 1.17 V peak-to-peak ripple.' },
        ],
      },
      reportPages: '94 and 104–106',
    },
  }),
  lab({
    slug: 'half-bridge-inverter',
    title: 'Half-bridge inverter',
    tagline: 'A half-bridge inverter synthesizes a 60 Hz AC waveform from DC. Two simulations show how switching frequency affects the ripple left after filtering.',
    tags: ['SPWM', 'LC filter', 'PSIM', 'MOSFETs'],
    role: 'Inverter simulation and bench characterization',
    overview:
      'Zoom out far enough and both of these inverter simulations give you a perfectly respectable 60 Hz sine wave. I was interested in the few millivolts of ripple riding on top. Each time the half-bridge switches, the inductor current ramps up or down, and a little of that switching shows up at the output even after the LC filter.' +
      '\n\n' +
      'In PSIM, we held the modulation index at 50% and subtracted the 60 Hz component so we could measure what was left. Raising the carrier from 50 to 90 kHz cut the peak-to-peak ripple from about 4.8 mV to 1.8 mV. A voltmeter reading alone would have missed the whole story. Both runs came out around 4.17 V RMS.',
    study: {
      figures: [
        {
          src: '/assets/projects/half-bridge-inverter/50-khz.webp',
          label: 'PSIM · 50 kHz',
          alt: 'PSIM cursors bracket a trough and the next crest in the simulated output ripple at 50 kHz.',
          caption: 'At 50% modulation, the cursors show 4.89 mV peak to peak. Our report gives about 4.8 mV.',
        },
        {
          src: '/assets/projects/half-bridge-inverter/90-khz.webp',
          label: 'PSIM · 90 kHz',
          alt: 'PSIM cursors show a smaller crest-to-trough difference at 90 kHz.',
          caption: 'At the same modulation, ripple fell to 1.8 mV peak to peak. The screenshots use different axis scales.',
        },
      ],
      contributions: [
        'I compared ripple and RMS voltage in PSIM while varying carrier frequency and modulation index.',
        'I led bench measurements with differential voltage and current probes, recording gate pulses, switching voltage, output voltage and inductor current.',
      ],
      design: [{
        title: 'Electrical design',
        text: 'The half-bridge switches between two voltage levels. Comparing a 60 Hz sine reference with a faster triangular carrier changes the width of each pulse. The LC filter passes the slow variation in the pulse average and attenuates the faster switching components.',
      }],
      testing: [{
        title: 'Isolating the ripple in PSIM',
        text: 'We kept the modulation index at 50% for both simulations and subtracted the 60 Hz component from the filtered output. The cursor difference between a local peak and trough gives the residual ripple. The screenshots use different scales, so the cursor readings give the comparison.',
      }, {
        title: 'Checking the hardware',
        text: 'On the bench, the gate pulses showed when the switches changed state. The voltage and current probes let us follow those transitions through the inductor and into the output. The millivolt values above come from PSIM.',
      }],
      reportPages: '123–125, 127–129 and 141',
    },
  }),
  lab({
    slug: 'three-phase-inverter',
    title: 'Three-phase inverter',
    tagline: 'A three-phase inverter produces AC from a DC supply. Comparing voltage spectra before and after the filter shows how much switching noise reaches the load.',
    tags: ['IGBT', 'SPWM', 'FFT', 'PSIM', 'LabVolt'],
    role: 'Three-phase modelling and experimental characterization',
    overview:
      'This is the lab where we came within 0.7 dB of one prediction and missed another by more than a factor of two. Our three-phase inverter used a 25 V DC bus and three sine references spaced 120° apart. We wanted the LC filter to pass the 60 Hz waveform and knock down the 20 kHz switching signal.' +
      '\n\n' +
      'I used the oscilloscope’s FFT to compare the 20 kHz peak on either side of the filter. We measured 57.7 dB of attenuation against 57.0 dB on paper. Then there was the phase voltage. We’d calculated 7.95 V RMS and measured just 3.53 V RMS. That second reading put a pretty clear limit on what we could claim from the first one.',
    study: {
      figures: [
        {
          src: '/assets/projects/three-phase-inverter/before.webp',
          label: 'Before the LC filter',
          alt: 'The channel 1 FFT shows the 20 kHz switching peak at the second cursor.',
          caption: 'Channel 1 FFT at 20 dB/div. The scope measured −5.90 dBV at 20 kHz.',
        },
        {
          src: '/assets/projects/three-phase-inverter/after.webp',
          label: 'After the LC filter',
          alt: 'The 20 kHz component nearly disappears into the noise floor in the channel 2 FFT.',
          caption: 'Channel 2 FFT at 20 dB/div. We measured −63.6 dBV at 20 kHz, a drop of 57.7 dB.',
        },
      ],
      contributions: [
        'I modelled a three-phase IGBT inverter in PSIM with a 25 V DC bus and 60 Hz sinusoidal PWM.',
        'I used LabVolt data acquisition and an oscilloscope to check line and phase voltages, then compared the two FFT readings.',
      ],
      design: [{
        title: 'Electrical design',
        text: 'Three switching legs follow sine references spaced 120° apart. At 90% modulation, the ideal phase voltage has a peak of 11.25 V on a 25 V bus. The 1 mH inductor and 45 µF capacitor should pass the 60 Hz waveform and strongly attenuate the 20 kHz carrier.',
      }],
      testing: [{
        title: 'Reading the spectra',
        text: 'The nearest FFT bin to the 60 Hz fundamental was 62.5 Hz. It read 10.6 dBV on both channels. At 20 kHz, subtracting the output level of −63.6 dBV from the input level of −5.90 dBV gives 57.7 dB of attenuation.',
      }, {
        title: 'Where the model agreed',
        text: 'At 20 kHz the measured attenuation of 57.7 dB was close to both the PSIM result of 55.0 dB and the calculated 57.0 dB. The model overestimated phase voltage. We measured 3.53 V RMS against a calculated 7.95 V RMS.',
      }],
      reportPages: '174–175',
    },
  }),
]
