import { Component, HostListener, Inject, OnDestroy, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { NavigationEnd, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';

@Component({
    selector: 'app-service-areas-modal',
    standalone: true,
    templateUrl: './service-areas-modal.html',
    styleUrl: './service-areas-modal.css',
})
export class ServiceAreasModalComponent implements OnInit, OnDestroy {
    /** Routes that trigger the one-time serviceable-areas popup. */
    private static readonly TRIGGER_ROUTES = ['/services', '/categories', '/pricing'];
    private static readonly SEEN_KEY = 'hl-areas-popup-seen';

    areas = [
        'Madhapur', 'Hi-Tech City', 'Kondapur', 'Financial District', 'Gachibowli',
        'Nallagandla', 'Lingampally', 'Madinaguda', 'Beeramguda', 'KPHB'
    ];

    /** Signal so the view updates under zoneless change detection. */
    readonly isOpen = signal(false);
    private routerSub?: Subscription;
    private openTimer?: ReturnType<typeof setTimeout>;
    /** Path of the previous in-app navigation; undefined on a direct landing. */
    private previousPath?: string;

    constructor(
        @Inject(PLATFORM_ID) private platformId: Object,
        private router: Router
    ) { }

    ngOnInit() {
        if (!isPlatformBrowser(this.platformId)) return;

        this.routerSub = this.router.events.pipe(
            filter((event): event is NavigationEnd => event instanceof NavigationEnd)
        ).subscribe(event => {
            const path = this.normalise(event.urlAfterRedirects);
            const cameFromHome = this.previousPath === '';
            this.previousPath = path;

            // Only on the first hop out of the home page — never on a direct landing.
            if (!cameFromHome) return;
            if (!ServiceAreasModalComponent.TRIGGER_ROUTES.includes(path)) return;
            if (this.hasSeen()) return;

            // Mark immediately so a fast second navigation can never re-trigger it.
            this.markSeen();
            this.openTimer = setTimeout(() => this.open(), 700);
        });
    }

    ngOnDestroy() {
        this.routerSub?.unsubscribe();
        clearTimeout(this.openTimer);
        this.unlockScroll();
    }

    @HostListener('document:keydown.escape')
    close() {
        if (!this.isOpen()) return;
        this.isOpen.set(false);
        this.unlockScroll();
    }

    private open() {
        this.isOpen.set(true);
        document.body.style.overflow = 'hidden';
    }

    private unlockScroll() {
        if (isPlatformBrowser(this.platformId)) {
            document.body.style.overflow = '';
        }
    }

    /** '/services?x=1#y' -> '/services', '/' -> '' */
    private normalise(url: string): string {
        return url.split('?')[0].split('#')[0].replace(/\/$/, '');
    }

    private hasSeen(): boolean {
        try {
            return sessionStorage.getItem(ServiceAreasModalComponent.SEEN_KEY) === '1';
        } catch {
            return false;
        }
    }

    private markSeen() {
        try {
            sessionStorage.setItem(ServiceAreasModalComponent.SEEN_KEY, '1');
        } catch {
            /* storage blocked (private mode) — popup simply shows again next navigation */
        }
    }
}
