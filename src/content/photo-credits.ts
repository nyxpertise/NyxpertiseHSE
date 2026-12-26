/** Photos taken in Morocco. Their licences ask for the author and the licence. */
const commons = (name: string) =>
  `https://commons.wikimedia.org/wiki/File:${name}`;
const licences = {
  'CC BY-SA 4.0': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'CC BY 2.0': 'https://creativecommons.org/licenses/by/2.0/',
  CC0: 'https://creativecommons.org/publicdomain/zero/1.0/',
};
const credit = (
  subject: string,
  author: string,
  licence: keyof typeof licences,
  file: string,
) => ({
  subject,
  author,
  licence,
  licenceUrl: licences[licence],
  source: commons(file),
});

export const photoCredits = [
  credit(
    'Port Tanger Med',
    'Bertrand SOUBEYRAND',
    'CC BY-SA 4.0',
    'Porte-conteneurs_Maersk_Congo_Tanger_med.jpg',
  ),
  credit(
    'Port de Casablanca',
    'N. Johannes',
    'CC BY-SA 4.0',
    'Casablanca-port2.jpg',
  ),
  credit(
    'Remorques et camions au port Tanger Med',
    'Bertrand SOUBEYRAND',
    'CC BY-SA 4.0',
    'Tractoristes_portuaires_Tanger_MED-photo_Bertrand_SOUBEYRAND-DSC_0008.jpg',
  ),
  credit(
    'Éoliennes au Maroc',
    'Miguel Turullols',
    'CC0',
    'Nabralift_tower_in_a_wind_farm_in_Morocco.jpg',
  ),
  credit(
    'Centrale solaire Noor, Ouarzazate',
    'Richard Allaway',
    'CC BY 2.0',
    'Noor_1_and_2_-_Ouarzazate_Solar_Power_Station_(48962353822).jpg',
  ),
  credit(
    'Champ dans la région de Taroudant',
    'Ali.toufella',
    'CC BY-SA 4.0',
    'Agricultural_fields_in_Taroudant_Province.jpg',
  ),
  credit(
    'Parlement, Rabat',
    'CAPTAIN RAJU',
    'CC0',
    'Parliament_of_Morocco_in_2026.04.jpg',
  ),
  credit(
    'Pont en construction, province de Settat',
    'Bertrand SOUBEYRAND',
    'CC BY-SA 4.0',
    'Pont_en_construction_province_Settat_Maroc-photo_Bertrand_SOUBEYRAND.jpg',
  ),
  credit(
    'Casablanca Finance City',
    'Chah.salah',
    'CC0',
    'Casa_finance_city_6.jpg',
  ),
];
