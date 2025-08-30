import { StudentData } from "@/components/StudentDataForm";
import { PredictionResult } from "@/components/PredictionResults";

export class PerformancePredictionEngine {
  private static calculateSubjectGrade(
    currentGrade: number,
    studyHours: number,
    attendance: number,
    parentEducation: string,
    internetAccess: boolean
  ): number {
    let predicted = currentGrade;
    
    // Study hours impact (up to 15% improvement)
    const studyImpact = Math.min(studyHours / 40, 1) * 15;
    predicted += studyImpact;
    
    // Attendance impact (up to 10% impact)
    const attendanceImpact = (attendance - 85) * 0.2;
    predicted += attendanceImpact;
    
    // Parent education impact
    const educationBonus = {
      'elementary': -2,
      'highschool': 0,
      'bachelor': 3,
      'master': 5,
      'phd': 7
    }[parentEducation] || 0;
    predicted += educationBonus;
    
    // Technology access
    if (internetAccess) predicted += 2;
    
    return Math.min(Math.max(predicted, 0), 100);
  }

  private static calculateOverallGPA(subjectGrades: Record<string, number>): number {
    const average = Object.values(subjectGrades).reduce((sum, grade) => sum + grade, 0) / Object.keys(subjectGrades).length;
    return (average / 100) * 4.0;
  }

  private static assessRiskLevel(gpa: number, attendance: number, studyHours: number): 'low' | 'medium' | 'high' {
    if (gpa >= 3.5 && attendance >= 90 && studyHours >= 20) return 'low';
    if (gpa >= 2.5 && attendance >= 75 && studyHours >= 10) return 'medium';
    return 'high';
  }

  private static generateFactors(data: StudentData, prediction: any): any[] {
    const factors = [];
    
    // Study habits
    if (data.studyHoursPerWeek >= 25) {
      factors.push({ name: 'Excellent Study Habits', impact: 12, positive: true });
    } else if (data.studyHoursPerWeek < 10) {
      factors.push({ name: 'Insufficient Study Time', impact: -8, positive: false });
    }
    
    // Attendance
    if (data.attendanceRate >= 95) {
      factors.push({ name: 'High Attendance', impact: 8, positive: true });
    } else if (data.attendanceRate < 80) {
      factors.push({ name: 'Low Attendance', impact: -12, positive: false });
    }
    
    // Sleep
    if (data.sleepHours >= 7 && data.sleepHours <= 9) {
      factors.push({ name: 'Healthy Sleep Schedule', impact: 6, positive: true });
    } else {
      factors.push({ name: 'Poor Sleep Habits', impact: -4, positive: false });
    }
    
    // Family support
    if (['bachelor', 'master', 'phd'].includes(data.parentEducation)) {
      factors.push({ name: 'Strong Family Education Background', impact: 10, positive: true });
    }
    
    // Technology access
    if (data.internetAccess && data.deviceAccess) {
      factors.push({ name: 'Good Technology Access', impact: 5, positive: true });
    }
    
    // Extracurriculars balance
    if (data.extracurriculars >= 1 && data.extracurriculars <= 3) {
      factors.push({ name: 'Balanced Extracurricular Activities', impact: 4, positive: true });
    } else if (data.extracurriculars > 5) {
      factors.push({ name: 'Over-commitment in Activities', impact: -3, positive: false });
    }
    
    return factors.slice(0, 6); // Return top 6 factors
  }

  private static generateRecommendations(data: StudentData, prediction: any): string[] {
    const recommendations = [];
    
    if (data.studyHoursPerWeek < 20) {
      recommendations.push('Increase study time to at least 20 hours per week for optimal performance.');
    }
    
    if (data.attendanceRate < 90) {
      recommendations.push('Improve attendance rate - consistent class participation is crucial for success.');
    }
    
    if (data.sleepHours < 7) {
      recommendations.push('Establish a healthy sleep schedule of 7-9 hours per night.');
    }
    
    if (!data.internetAccess || !data.deviceAccess) {
      recommendations.push('Seek access to technology resources through school or library programs.');
    }
    
    if (data.extracurriculars === 0) {
      recommendations.push('Consider joining 1-2 extracurricular activities to develop well-rounded skills.');
    }
    
    // Subject-specific recommendations
    const lowestSubject = Object.entries(prediction.subjectPredictions)
      .reduce((min, [subject, grade]) => (grade as number) < min.grade ? { subject, grade: grade as number } : min, 
              { subject: '', grade: 100 });
    
    if (lowestSubject.grade < 80) {
      recommendations.push(`Focus extra attention on ${lowestSubject.subject} - consider tutoring or additional practice.`);
    }
    
    recommendations.push('Maintain a consistent daily routine with dedicated time for homework and review.');
    recommendations.push('Seek help from teachers or tutors when experiencing difficulties in any subject.');
    
    return recommendations.slice(0, 6);
  }

  static predict(data: StudentData): PredictionResult {
    // Calculate subject predictions
    const subjectPredictions = {
      math: this.calculateSubjectGrade(
        data.subjects.math, 
        data.studyHoursPerWeek, 
        data.attendanceRate, 
        data.parentEducation, 
        data.internetAccess
      ),
      science: this.calculateSubjectGrade(
        data.subjects.science, 
        data.studyHoursPerWeek, 
        data.attendanceRate, 
        data.parentEducation, 
        data.internetAccess
      ),
      english: this.calculateSubjectGrade(
        data.subjects.english, 
        data.studyHoursPerWeek, 
        data.attendanceRate, 
        data.parentEducation, 
        data.internetAccess
      ),
      history: this.calculateSubjectGrade(
        data.subjects.history, 
        data.studyHoursPerWeek, 
        data.attendanceRate, 
        data.parentEducation, 
        data.internetAccess
      ),
    };

    const overallGPA = this.calculateOverallGPA(subjectPredictions);
    const riskLevel = this.assessRiskLevel(overallGPA, data.attendanceRate, data.studyHoursPerWeek);
    
    // Calculate confidence based on data quality
    const confidence = Math.min(
      85 + 
      (data.previousGPA > 0 ? 5 : 0) +
      (data.attendanceRate > 0 ? 3 : 0) +
      (data.studyHoursPerWeek > 0 ? 3 : 0) +
      (Object.values(data.subjects).some(grade => grade > 0) ? 4 : 0),
      98
    );

    const prediction = {
      overallGPA,
      confidence,
      riskLevel,
      subjectPredictions
    };

    return {
      ...prediction,
      factors: this.generateFactors(data, prediction),
      recommendations: this.generateRecommendations(data, prediction)
    };
  }
}