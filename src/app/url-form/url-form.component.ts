import { Component } from '@angular/core';
import { UrlService } from '../url.service';

@Component({
  selector: 'app-url-form',
  templateUrl: './url-form.component.html',
  styleUrls: ['./url-form.component.css']
})
export class UrlFormComponent {
  longUrl = '';
isPrivate = false;
shortUrl = '';

constructor(private urlService: UrlService) {}

createShortUrl() {
  this.urlService.createUrl(this.longUrl, this.isPrivate).subscribe(res => {
    this.shortUrl = res.shortUrl;
  });
}
}
