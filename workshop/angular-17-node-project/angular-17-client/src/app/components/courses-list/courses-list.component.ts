import { Component, OnInit } from '@angular/core';
import { Course } from '../../models/course.model';
import { CourseService } from '../../services/course.service';

@Component({
  selector: 'app-courses-list',
  templateUrl: './courses-list.component.html',
  styleUrls: ['./courses-list.component.css'],
})
export class CoursesListComponent implements OnInit {
  courses?: Course[];
  title = '';

  constructor(private courseService: CourseService) {}

  ngOnInit(): void {
    this.retrieveCourses();
  }

  retrieveCourses(): void {
    this.courseService.getAll().subscribe({
      next: (data) => {
        this.courses = data;
      },
      error: (e) => console.error(e),
    });
  }

  searchTitle(): void {
    this.courseService.findByTitle(this.title).subscribe({
      next: (data) => {
        this.courses = data;
      },
      error: (e) => console.error(e),
    });
  }

  removeAll(): void {
    this.courseService.deleteAll().subscribe({
      next: () => this.retrieveCourses(),
      error: (e) => console.error(e),
    });
  }
}
