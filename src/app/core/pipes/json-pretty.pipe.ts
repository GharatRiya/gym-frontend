import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'jsonPretty',
    standalone: true,
})
export class JsonPrettyPipe implements PipeTransform {
    transform(value: any): string {
        return JSON.stringify(value, null, 4); // 4 spaces
    }
}
