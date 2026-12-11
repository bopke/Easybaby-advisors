// Blocks that differ in the /new variant (copy from the content proposal).
import { PHOTO_TEACHER } from "./blocks";

export function NewTeacher() {
  return (
    <div className="s-teacher">
      <img className="s-washed" src={PHOTO_TEACHER} alt="Izabela Banach" />
      <div>
        <span className="s-kicker">Autorka programu</span>
        <h3>Izabela Banach</h3>
        <p>
          16 lat pracy jako doradca noszenia · 12 lat szkolenia doradców noszenia · 3 lata intensywnej opieki nad
          noworodkami · absolwentka WUM · studentka AWF · terapeutka craniosacral
        </p>
        <p className="s-quote">
          „Uczę specjalistów rozumieć, co robią ich ręce, co robi tkanina i co w odpowiedzi robi ciało dziecka.”
        </p>
      </div>
    </div>
  );
}
