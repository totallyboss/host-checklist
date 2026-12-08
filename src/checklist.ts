export interface ChecklistItem {
  id: string
  label: string
  note?: string
  indent?: boolean
  heading?: string
}

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: '1', label: 'Power on main host computer', heading: 'Main Host' },
  { id: '3', label: 'Open JW Library' },
  { id: '4', label: 'Start Zoom Meeting' },
  { id: '5', label: 'Unmute and enable video' },
  { id: '11a', label: 'Disable participants from muting themselves' },
  { id: '11b', label: 'Turn off play chime on entry' },
  { id: '12', label: 'Launch poll' },
  {
    id: '14',
    label: 'Spotlight speaker',
    note: 'Once multiple participants have joined',
  },
  { id: '6', label: 'Power on co-host computer', heading: 'Co-host' },
  { id: '8', label: 'Join Zoom Meeting as co-host' },
  { id: '9', label: 'Maximise screen for foyer display' },
  { id: '17', label: 'Join Zoom on the baby tablet, switch view to participants' },
  { id: '19', label: 'Disconnect audio for baby tablet' },
  { id: '18', label: 'Check camera presets' },
  {
    id: '13',
    label: 'Test and play media',
    heading: 'Media',
  },
  {
    id: '13c',
    label: 'Share screen and sound',
    indent: true,
  },
  {
    id: '13a',
    label: 'Click More and turn on "Optimise for video sharing"',
    indent: true,
  },
  {
    id: '13b',
    label: 'Set Sharing Sound Mode to Stereo (High-fidelity)',
    indent: true,
    note: 'These settings are then saved for the rest of the meeting',
  },
  {
    id: '13d',
    label: 'Confirm sound is being shared to co-host laptop',
    indent: true,
  },
  { id: '20', label: 'Download and test media' },
  { id: '21', label: 'Confirm with speaker their media is correct, and when they would like it displayed' },
  { id: '2', label: 'Turn on Main TV Screens', heading: 'Power on and testing' },
  { id: '7', label: 'Turn on Mixer, Amp, Equalizer' },
  { id: '10', label: 'Turn on speaker TV with remote control' },
  {
    id: '15',
    label: 'Roving microphones into holder',
    note: 'Check power settings — green is good, if yellow change the batteries',
  },
  { id: '16', label: 'Test microphones — stage, roving' },
]
