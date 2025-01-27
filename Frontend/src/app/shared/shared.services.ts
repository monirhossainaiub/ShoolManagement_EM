import { EventEmitter, Injectable } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { BehaviorSubject, Observable, Subject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SharedService {

    private isOpen: boolean;
    public fuelType: string = "";
    public userID: any = "";
    private currentState: string = "cancel";
    sidebarToggled = new EventEmitter<boolean>();
    notificationReadEvent = new EventEmitter()
    public isLoading = new BehaviorSubject(false);
    private closeForm = new Subject<any>();
    constructor(private modalService: NgbModal) {
        this.isOpen = true;
    }

    onSidebarToggle() {
        this.isOpen = !this.isOpen;
        this.sidebarToggled.next(this.isOpen);
    }

    setCurrentState(currentState: string) {
        this.currentState = currentState;
    }
    getCurrentState() {
        return this.currentState;
    }

    sendCloseForm(message: string) {
        this.closeForm.next({ text: message });
    }

    getCloseForm(): Observable<any> {
        return this.closeForm.asObservable();
    }

}
