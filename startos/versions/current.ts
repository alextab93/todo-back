import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '0.1.3:0',
  releaseNotes: {
    en_US: 'Show a concise database readiness message in the service status.',
    es_ES: 'Muestra un mensaje conciso sobre el estado de la base de datos.',
    de_DE: 'Zeigt eine kurze Meldung zur Datenbankbereitschaft an.',
    pl_PL: 'Wyświetla zwięzły komunikat o gotowości bazy danych.',
    fr_FR: 'Affiche un message concis sur la disponibilité de la base de données.',
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
