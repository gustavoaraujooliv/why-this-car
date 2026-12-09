import { Component, input, output, signal } from "@angular/core";
import { disabled, form, FormField, minLength } from "@angular/forms/signals";
import { MatIconButton } from "@angular/material/button";
import { MatFormField, MatSuffix } from "@angular/material/form-field";
import { MatIcon } from "@angular/material/icon";
import { MatInput } from "@angular/material/input";

@Component({
    selector: "app-chat-input",
    templateUrl: "./chat-input.html",
    imports: [
        MatFormField,
        MatInput,
        MatIconButton,
        MatSuffix,
        MatIcon,
        FormField
    ]
})
export class ChatInputComponent {
    readonly emitQuery = output<string>();
    readonly isLoading = input<boolean>();
    readonly query = form(signal(""), (f) => {
        minLength(f, 1, { message: 'Digite algo antes de enviar!!' });
        disabled(f, { when: () => this.isLoading() === true });
    });


    submit(): void {
        if (this.isLoading() || this.query().invalid()) {
            return;
        }

        const value = this.query().value();

        this.emitQuery.emit(value)

        this.query().value.set('');
    }
}