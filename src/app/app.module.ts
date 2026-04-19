import { NgModule }            from '@angular/core';
import { BrowserModule }       from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

import { AppRoutingModule }    from './app-routing.module';
import { SharedModule }        from './shared/shared.module';

// Root component
import { AppComponent }        from './app.component';

// Layout
import { NavbarComponent }     from './layout/navbar/navbar.component';
import { FooterComponent }     from './layout/footer/footer.component';

// Pages
import { HomePage }            from './pages/home/home.page';
import { PortfolioPage }       from './pages/portfolio/portfolio.page';

// Students Feature
import { StudentsListPage }    from './features/students/pages/students-list/students-list.page';
import { StudentDetailPage }   from './features/students/pages/student-detail/student-detail.page';
import { EditStudentPage }     from './features/students/pages/edit-student/edit-student.page';
import { StudentCardComponent }from './features/students/components/student-card/student-card.component';
import { StudentFormComponent }from './features/students/components/student-form/student-form.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    FooterComponent,
    HomePage,
    PortfolioPage,
    StudentsListPage,
    StudentDetailPage,
    EditStudentPage,
    StudentCardComponent,
    StudentFormComponent,
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    SharedModule,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
