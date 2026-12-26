import { TestBed } from '@angular/core/testing';
import { Http } from '@angular/http';
import { GlobalService } from '../global.service';

import { SportApiService } from '../sport-borrow-list/sport-api.service';

describe('SportApiService', () => {
    let service: SportApiService;

    beforeEach(() => {
        TestBed.configureTestingModule({ providers: [
            SportApiService,
            { provide: Http, useValue: jasmine.createSpyObj('Http', ['get']) },
            { provide: GlobalService, useValue: {} }
        ] });
        service = TestBed.get(SportApiService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
