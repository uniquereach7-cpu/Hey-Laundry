import { Component, signal } from '@angular/core';

interface GalleryPhoto {
  kind: 'photo';
  title: string;
  file: string;
  alt: string;
  width: number;
}

interface GalleryVideo {
  kind: 'video';
  title: string;
  file: string;
  cover: string;
  duration: string;
}

@Component({
  selector: 'app-gallery',
  standalone: true,
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class GalleryComponent {
  protected readonly mediaPath = 'assets/newStuff/';
  protected readonly selected = signal<GalleryPhoto | GalleryVideo | null>(null);
  protected readonly videoFailed = signal(false);

  protected readonly photos: readonly GalleryPhoto[] = [
    {
      kind: 'photo',
      title: 'One place for all your cleaning',
      file: 'ph1.jpg.jpeg',
      alt: 'Hey Laundry poster showing sarees, shoes, blankets and blazers on one clothing rack',
      width: 512,
    },
    {
      kind: 'photo',
      title: 'Just bag it',
      file: 'ph2.jpg.jpeg',
      alt: 'A laundry bag full of clothes and a note about free pickup and delivery',
      width: 512,
    },
    {
      kind: 'photo',
      title: 'A fresher way to ease your day',
      file: 'ph3.jpg.jpeg',
      alt: 'A person pulling a yellow garment out of a blue laundry basket',
      width: 518,
    },
    {
      kind: 'photo',
      title: 'Small details, spotless care',
      file: 'ph4.jpg.jpeg',
      alt: 'Miniature figures tending to the knit of a mustard-yellow sweater',
      width: 518,
    },
    {
      kind: 'photo',
      title: 'Everyday stain care',
      file: 'ph5.jpg.jpeg',
      alt: 'A white shirt marked with everyday stains including chai, biryani, sambar and chutney',
      width: 512,
    },
  ];

  protected readonly videos: readonly GalleryVideo[] = [
    { kind: 'video', title: 'Sneaker cleaning', file: 'vid1.mp4', cover: 'vid1-cover.webp', duration: '0:29' },
    { kind: 'video', title: 'Shoe care up close', file: 'vid2.mp4', cover: 'vid2-cover.webp', duration: '0:20' },
    { kind: 'video', title: 'Occasion wear care', file: 'vid3.mp4', cover: 'vid3-cover.webp', duration: '0:20' },
    { kind: 'video', title: 'Laundry day with Hey Laundry', file: 'vid4.mp4', cover: 'vid4-cover.webp', duration: '0:30' },
  ];

  protected jumpTo(section: HTMLElement): void {
    section.focus({ preventScroll: true });
    section.scrollIntoView({ block: 'start' });
  }

  protected openViewer(viewer: HTMLDialogElement, item: GalleryPhoto | GalleryVideo): void {
    this.videoFailed.set(false);
    this.selected.set(item);
    viewer.showModal();
  }
}
