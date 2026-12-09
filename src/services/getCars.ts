import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { CarData } from "../shared/interfaces";

@Injectable({
    providedIn: "root"
})
export class GetCarsService {
    private readonly apiUrl: string = "https://mysql-basic-exercise.onrender.com/cars";
    private readonly httpClient = inject(HttpClient);


    public searchCars(): Observable<Array<CarData>> {
        return this.httpClient.get<Array<CarData>>(this.apiUrl)
    }
}