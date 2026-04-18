import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Course, CoursePhase } from '../../models/course.model';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-add-course',
  templateUrl: './add-course.component.html',
  styleUrls: ['./add-course.component.css'],
})
export class AddCourseComponent {
  course: Course = {
    title: '',
    description: '',
    phases: [{ title: '', videoUrl: '' }],
  };
  submitted = false;

  constructor(
    private courseService: CourseService,
    private router: Router
  ) {}

  addPhase(): void {
    const phases = this.course.phases || [];
    phases.push({ title: '', videoUrl: '', order: phases.length });
    this.course.phases = phases;
  }

  removePhase(index: number): void {
    const phases = this.course.phases || [];
    phases.splice(index, 1);
    this.course.phases = phases.map((p, i) => ({ ...p, order: i }));
  }

  saveCourse(): void {
    const phases = (this.course.phases || [])
      .filter((p) => (p.title || '').trim() && (p.videoUrl || '').trim())
      .map((p, i) => ({
        title: p.title!.trim(),
        videoUrl: p.videoUrl!.trim(),
        order: i,
      }));

    const data = {
      title: this.course.title,
      description: this.course.description || '',
      phases,
    };

    this.courseService.create(data).subscribe({
      next: (res: { id?: string }) => {
        this.submitted = true;
        if (res?.id) {
          this.router.navigate(['/courses', res.id]);
        }
      },
      error: (e) => console.error(e),
    });
  }

  newCourse(): void {
    this.submitted = false;
    this.course = {
      title: '',
      description: '',
      phases: [{ title: '', videoUrl: '' }],
    };
  }
}
