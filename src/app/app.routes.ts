import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { QuizFormComponent } from './components/quiz-form/quiz-form';
import { StickerFormComponent } from './components/sticker-form/sticker-form';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'quiz-form', component: QuizFormComponent },
  { path: 'sticker-form', component: StickerFormComponent },
  { path: '**', redirectTo: '' }
];
