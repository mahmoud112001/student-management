import { NgModule }             from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomePage }         from './pages/home/home.page';
import { PortfolioPage }    from './pages/portfolio/portfolio.page';
import { StudentsListPage } from './features/students/pages/students-list/students-list.page';
import { StudentDetailPage }from './features/students/pages/student-detail/student-detail.page';
import { EditStudentPage }  from './features/students/pages/edit-student/edit-student.page';

const routes: Routes = [
  { path: '',              component: HomePage,         title: 'Dashboard — StudentHub' },
  { path: 'portfolio',     component: PortfolioPage,    title: 'Portfolio — StudentHub' },
  { path: 'students',      component: StudentsListPage, title: 'Students — StudentHub'  },
  { path: 'students/new',  component: EditStudentPage,  title: 'Add Student — StudentHub' },
  { path: 'students/:id',  component: StudentDetailPage,title: 'Student Detail — StudentHub' },
  { path: 'students/:id/edit', component: EditStudentPage, title: 'Edit Student — StudentHub' },
  { path: '**',            redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'top' })],
  exports: [RouterModule],
})
export class AppRoutingModule {}
