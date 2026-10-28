import { Component, ChangeDetectionStrategy, inject } from "@angular/core";
import { LoggerService } from "../../services/logger.service";
import { ToastrService } from "@openng/ngx-toastr";
import { CvService } from "../services/cv.service";
import { ListComponent } from "../list/list.component";
import { CvCardComponent } from "../cv-card/cv-card.component";
import { EmbaucheComponent } from "../embauche/embauche.component";
import { UpperCasePipe, DatePipe } from "@angular/common";
@Component({
    selector: "app-cv",
    templateUrl: "./cv.component.html",
    styleUrls: ["./cv.component.css"],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [ListComponent, CvCardComponent, EmbaucheComponent, UpperCasePipe, DatePipe]
})
export class CvComponent {
  private logger = inject(LoggerService);
  private toastr = inject(ToastrService);
  private cvService = inject(CvService);

  readonly cvs = this.cvService.cvList;
  readonly selectedCv = this.cvService.selectedCv;

  date = new Date();

  constructor() {
    this.cvService.getCvs().subscribe({
      next: (cvs) => {
        this.cvService.setCvList(cvs);
      },
      error: () => {
        this.cvService.setCvList(this.cvService.getFakeCvs());
        this.toastr.error(`
          Attention!! Les données sont fictives, problème avec le serveur.
          Veuillez contacter l'admin.`);
      },
    });
    this.logger.logger("je suis le cvComponent");
    this.toastr.info("Bienvenu dans notre CvTech");
  }
}
