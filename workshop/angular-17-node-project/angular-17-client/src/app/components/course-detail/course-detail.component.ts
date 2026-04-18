import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { Course, CoursePhase } from '../../models/course.model';
import { CourseService } from '../../services/course.service';
import { toVideoEmbedSrc } from '../../utils/video-url.util';

@Component({
  selector: 'app-course-detail',
  templateUrl: './course-detail.component.html',
  styleUrls: ['./course-detail.component.css'],
})
export class CourseDetailComponent implements OnInit {
  course?: Course;
  sortedPhases: CoursePhase[] = [];

  constructor(
    private route: ActivatedRoute,
    private courseService: CourseService,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit(): void {
    this.getCourse(this.route.snapshot.params['id']);
  }

  getCourse(id: string): void {
    this.courseService.get(id).subscribe({
      next: (data) => {
        this.course = data;
        const phases = data.phases || [];
        this.sortedPhases = [...phases].sort(
          (a, b) => (a.order ?? 0) - (b.order ?? 0)
        );
      },
      error: (e) => console.error(e),
    });
  }

  safeEmbed(url: string | undefined): SafeResourceUrl {
    const src = toVideoEmbedSrc(url || '');
    return this.sanitizer.bypassSecurityTrustResourceUrl(src);
  }
}
