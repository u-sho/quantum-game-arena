// eslint-disable-next-line no-restricted-imports -- Both apps use the same build configuration.
import { appConfig } from '../vite.config.ts';
import { LOCAL_PORTS } from '@qgame/shared/env';

export default appConfig(LOCAL_PORTS.tictactoe);
