import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToasterContainerComponent } from './shared/components/toaster';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterOutlet, ToasterContainerComponent],
    templateUrl: './app.component.html',
    styleUrl: './app.component.sass',
})
export class AppComponent {
    title = 'starter-kit';
}
