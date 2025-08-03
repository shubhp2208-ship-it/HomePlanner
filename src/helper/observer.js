import { Subject } from 'rxjs';

const loadingService = new Subject();
const favoriteService = new Subject();

export { loadingService, favoriteService };
