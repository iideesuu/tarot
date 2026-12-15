<script lang="ts">
// Keep the wheel legible without an installed symbol font or emoji support.
const symbols: Record<string, string> = {
  '♈': 'M12 21 C12 11 11 3 6 3 C2 3 1 8 5 10 M12 21 C12 11 13 3 18 3 C22 3 23 8 19 10',
  '♉': 'M1 3 C6 3 6 9 12 9 S18 3 23 3 M12 9 A6 6 0 1 0 12 21 A6 6 0 1 0 12 9',
  '♊': 'M4 3 Q12 6 20 3 M4 21 Q12 18 20 21 M9 4.3 V19.7 M15 4.3 V19.7',
  '♋': 'M21 7 Q12 1 5 6 Q2 8 3 11 A3.6 3.6 0 1 0 5 6 M3 17 Q12 23 19 18 Q22 16 21 13 A3.6 3.6 0 1 0 19 18',
  '♌': 'M9 16 A3.4 3.4 0 1 0 2.2 16 A3.4 3.4 0 1 0 9 16 C9 12 4 3 13 3 C23 3 11 21 18 21 Q21 21 22 18',
  '♍': 'M1 5 Q4 5 4 9 V17 M4 9 Q8 0 9 8 V17 M9 9 Q13 0 14 8 V15 Q14 20 21 21 M14 13 Q18 3 21 10 Q24 16 11 21',
  '♎': 'M2 20 H22 M2 15 H9 A6 6 0 1 1 15 15 H22',
  '♏': 'M1 5 Q4 5 4 9 V18 M4 9 Q8 0 9 8 V18 M9 9 Q13 0 14 8 V14 Q14 21 22 17 M18 15 L22 17 L20 21',
  '♐': 'M4 20 L20 4 M11 4 H20 V13 M4 10 L14 20',
  '♑': 'M1 6 Q4 1 6 6 L9 16 L13 4 V15 Q13 22 8 22 M13 15 C14 7 23 8 22 15 C21 22 13 19 13 15',
  '♒': 'M1 10 L6 6 L9 10 L14 6 L17 10 L22 6 M1 18 L6 14 L9 18 L14 14 L17 18 L22 14',
  '♓': 'M5 3 Q13 12 5 21 M19 3 Q11 12 19 21 M3 12 H21',
  '☉': 'M12 3 A9 9 0 1 0 12 21 A9 9 0 1 0 12 3 M12 11 A1 1 0 1 0 12 13 A1 1 0 1 0 12 11',
  '☽': 'M6 3 A9.5 9.5 0 1 1 6 21 Q20 12 6 3 Z',
  '☿': 'M7 2 A5 5 0 0 0 17 2 M12 7 A4.5 4.5 0 1 0 12 16 A4.5 4.5 0 1 0 12 7 M12 16 V22 M8 19 H16',
  '♀': 'M12 2 A6 6 0 1 0 12 14 A6 6 0 1 0 12 2 M12 14 V22 M7.5 18 H16.5',
  '♂': 'M9 9 A6 6 0 1 0 9 21 A6 6 0 1 0 9 9 M13.3 10.7 L21 3 M14 3 H21 V10',
  '♃': 'M4 8 C4 1 14 1 11 9 Q9 13 4 16 H21 M16 3 V22',
  '♄': 'M3 6 H12 M7 2 V17 C7 6 22 6 16 16 Q11 24 19 21',
  '♅': 'M12 13 A4 4 0 1 0 12 21 A4 4 0 1 0 12 13 M12 13 V3 M5 3 V13 M19 3 V13 M5 8 H19',
  '♆': 'M4 5 Q4 14 12 14 T20 5 M2 7 L4 4 L6 7 M18 7 L20 4 L22 7 M12 2 V22 M10 5 L12 2 L14 5 M7 18 H17',
  '♇': 'M12 2 A3.5 3.5 0 1 0 12 9 A3.5 3.5 0 1 0 12 2 M5 6 A7 7 0 0 0 19 6 M12 13 V22 M7 18 H17',
}
</script>

<script setup lang="ts">
defineProps<{ symbol: string }>()
</script>

<template>
  <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 24 24"
    stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path :d="symbols[symbol]" />
  </svg>
</template>
