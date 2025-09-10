import { Component } from '@angular/core';
import { UrlService } from '../url.service';

@Component({
  selector: 'app-url-list',
  templateUrl: './url-list.component.html',
  styleUrls: ['./url-list.component.css']
})
export class UrlListComponent {

  urls: any[] = [];

constructor(private urlService: UrlService) {}

ngOnInit() {
  this.loadUrls();
}

loadUrls() {
  this.urlService.getPublicUrls().subscribe(res => this.urls = res);
}

copyUrl(link: string) {
  navigator.clipboard.writeText(link);
  alert("Copied to clipboard!");
}

deleteUrl(id: number) {
  this.urlService.deleteUrl(id).subscribe(() => this.loadUrls());
}
searchText = '';

search() {
  this.urlService.searchUrl(this.searchText).subscribe(res => this.urls = [res]);
}
}
