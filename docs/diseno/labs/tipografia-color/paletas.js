/* Cinco colores base por cuatro armonías. El primero de cada lista es el base; claro va sobre blanco y oscuro sobre negro.
   mejorCon3: el cuarto color repite o debilita, conviene probarla sin él. */
window.ARMONIAS = [
  { base: 'Azul', armonia: 'Complementary', claro: ['#1A50AD', '#FFB12C', '#C0D5FA', '#F9DDAF'], oscuro: ['#5088FF', '#FFC054', '#C0D5FA', '#F9DDAF'], mejorCon3: true },
  { base: 'Azul', armonia: 'Split complementary', claro: ['#1A50AD', '#FF6A53', '#C6E01B', '#C0D5FA'], oscuro: ['#5088FF', '#FF7D69', '#D2E843', '#C0D5FA'] },
  { base: 'Azul', armonia: 'Analogous', claro: ['#1A50AD', '#26C6DF', '#7E6CF6', '#B652F1'], oscuro: ['#5088FF', '#49CFE4', '#8978F7', '#BE63F2'] },
  { base: 'Azul', armonia: 'Tetradic', claro: ['#1A50AD', '#B652F1', '#FFB12C', '#8FDC63'], oscuro: ['#5088FF', '#BE63F2', '#FFC054', '#A3E27F'] },
  { base: 'Morado', armonia: 'Complementary', claro: ['#6B23AD', '#9BDD5F', '#E2C8FB', '#D0EDB5'], oscuro: ['#A35CFF', '#AEE37C', '#E2C8FB', '#D0EDB5'], mejorCon3: true },
  { base: 'Morado', armonia: 'Split complementary', claro: ['#6B23AD', '#D9DD14', '#6BD76D', '#E2C8FB'], oscuro: ['#A35CFF', '#E3E715', '#82DD84', '#E2C8FB'] },
  { base: 'Morado', armonia: 'Analogous', claro: ['#6B23AD', '#7471F7', '#E64AE3', '#FB60AA'], oscuro: ['#A35CFF', '#7F7DF7', '#E961E6', '#FC75B5'] },
  { base: 'Morado', armonia: 'Tetradic', claro: ['#6B23AD', '#FB60AA', '#9BDD5F', '#50D294'], oscuro: ['#A35CFF', '#FC75B5', '#AEE37C', '#6BD9A4'], mejorCon3: true },
  { base: 'Petróleo', armonia: 'Complementary', claro: ['#064F6E', '#FF7A41', '#A3DEF8', '#FBD9CB'], oscuro: ['#2E9FCC', '#FF8C5B', '#A3DEF8', '#FBD9CB'], mejorCon3: true },
  { base: 'Petróleo', armonia: 'Split complementary', claro: ['#064F6E', '#FD5E7F', '#F9C804', '#A3DEF8'], oscuro: ['#2E9FCC', '#FE738F', '#FCD539', '#A3DEF8'] },
  { base: 'Petróleo', armonia: 'Analogous', claro: ['#064F6E', '#2ECFAF', '#638DF7', '#62D384'], oscuro: ['#2E9FCC', '#4ED7BC', '#7298F7', '#7ADA97'], mejorCon3: true },
  { base: 'Petróleo', armonia: 'Tetradic', claro: ['#064F6E', '#8F64F5', '#FF7A41', '#AFE03D'], oscuro: ['#2E9FCC', '#9971F6', '#FF8C5B', '#C0E666'] },
  { base: 'Frambuesa', armonia: 'Complementary', claro: ['#D7255E', '#3FD1A2', '#FAC2D4', '#BCEEDE'], oscuro: ['#FF4A82', '#5DD8B1', '#FAC2D4', '#BCEEDE'], mejorCon3: true },
  { base: 'Frambuesa', armonia: 'Split complementary', claro: ['#D7255E', '#6AD47D', '#34C3E3', '#FAC2D4'], oscuro: ['#FF4A82', '#81DB91', '#52CCE7', '#FAC2D4'] },
  { base: 'Frambuesa', armonia: 'Analogous', claro: ['#D7255E', '#EE51D2', '#FF6E4F', '#FFAA2D'], oscuro: ['#FF4A82', '#F068D8', '#FF8166', '#FFB952'] },
  { base: 'Frambuesa', armonia: 'Tetradic', claro: ['#D7255E', '#FFBB29', '#3FD1A2', '#6291F7'], oscuro: ['#FF4A82', '#FFC956', '#5DD8B1', '#719CF7'] },
  { base: 'Verde agua', armonia: 'Complementary', claro: ['#30A090', '#FE5E75', '#99E5DA', '#FCD6DC'], oscuro: ['#2FC4AD', '#FE7386', '#99E5DA', '#FCD6DC'], mejorCon3: true },
  { base: 'Verde agua', armonia: 'Split complementary', claro: ['#30A090', '#F65ABE', '#FF7F38', '#99E5DA'], oscuro: ['#2FC4AD', '#F76FC6', '#FF9153', '#99E5DA'] },
  { base: 'Verde agua', armonia: 'Analogous', claro: ['#30A090', '#64D482', '#4BB3ED', '#89DB65'], oscuro: ['#2FC4AD', '#7CDA95', '#62BDEF', '#9EE180'], mejorCon3: true },
  { base: 'Verde agua', armonia: 'Tetradic', claro: ['#30A090', '#687CF7', '#FE5E75', '#F0CF08'], oscuro: ['#2FC4AD', '#7587F7', '#FE7386', '#F8DA29'] },
];
