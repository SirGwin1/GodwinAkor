import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

export interface StudentData {
  name: string;
  age: number;
  gender: string;
  previousGPA: number;
  attendanceRate: number;
  studyHoursPerWeek: number;
  extracurriculars: number;
  parentEducation: string;
  familyIncome: string;
  sleepHours: number;
  internetAccess: boolean;
  deviceAccess: boolean;
  subjects: {
    math: number;
    science: number;
    english: number;
    history: number;
  };
  notes: string;
}

interface StudentDataFormProps {
  onSubmit: (data: StudentData) => void;
}

export const StudentDataForm = ({ onSubmit }: StudentDataFormProps) => {
  const [formData, setFormData] = useState<StudentData>({
    name: "",
    age: 16,
    gender: "",
    previousGPA: 0,
    attendanceRate: 95,
    studyHoursPerWeek: 20,
    extracurriculars: 1,
    parentEducation: "",
    familyIncome: "",
    sleepHours: 8,
    internetAccess: true,
    deviceAccess: true,
    subjects: {
      math: 0,
      science: 0,
      english: 0,
      history: 0,
    },
    notes: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.gender || !formData.parentEducation || !formData.familyIncome) {
      toast.error("Please fill in all required fields");
      return;
    }
    onSubmit(formData);
    toast.success("Student data submitted for prediction");
  };

  const updateFormData = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const updateSubject = (subject: keyof StudentData['subjects'], value: number) => {
    setFormData(prev => ({
      ...prev,
      subjects: {
        ...prev.subjects,
        [subject]: value
      }
    }));
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-primary">Student Information</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Student Name *</Label>
              <Input
                id="name"
                value={formData.name}
                onChange={(e) => updateFormData('name', e.target.value)}
                placeholder="Enter student name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                min="5"
                max="25"
                value={formData.age}
                onChange={(e) => updateFormData('age', parseInt(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Gender *</Label>
              <Select value={formData.gender} onValueChange={(value) => updateFormData('gender', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Academic Performance */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="previousGPA">Previous GPA (0-4.0)</Label>
              <Input
                id="previousGPA"
                type="number"
                step="0.1"
                min="0"
                max="4.0"
                value={formData.previousGPA}
                onChange={(e) => updateFormData('previousGPA', parseFloat(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="attendanceRate">Attendance Rate (%)</Label>
              <Input
                id="attendanceRate"
                type="number"
                min="0"
                max="100"
                value={formData.attendanceRate}
                onChange={(e) => updateFormData('attendanceRate', parseInt(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="studyHours">Study Hours/Week</Label>
              <Input
                id="studyHours"
                type="number"
                min="0"
                max="168"
                value={formData.studyHoursPerWeek}
                onChange={(e) => updateFormData('studyHoursPerWeek', parseInt(e.target.value))}
              />
            </div>
          </div>

          {/* Subject Grades */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-primary">Current Subject Grades (0-100)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="math">Mathematics</Label>
                <Input
                  id="math"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.subjects.math}
                  onChange={(e) => updateSubject('math', parseInt(e.target.value))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="science">Science</Label>
                <Input
                  id="science"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.subjects.science}
                  onChange={(e) => updateSubject('science', parseInt(e.target.value))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="english">English</Label>
                <Input
                  id="english"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.subjects.english}
                  onChange={(e) => updateSubject('english', parseInt(e.target.value))}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="history">History</Label>
                <Input
                  id="history"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.subjects.history}
                  onChange={(e) => updateSubject('history', parseInt(e.target.value))}
                />
              </div>
            </div>
          </div>

          {/* Background Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="parentEducation">Parent Education *</Label>
              <Select value={formData.parentEducation} onValueChange={(value) => updateFormData('parentEducation', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select education level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="elementary">Elementary</SelectItem>
                  <SelectItem value="highschool">High School</SelectItem>
                  <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                  <SelectItem value="master">Master's Degree</SelectItem>
                  <SelectItem value="phd">PhD</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="familyIncome">Family Income *</Label>
              <Select value={formData.familyIncome} onValueChange={(value) => updateFormData('familyIncome', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select income range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low (&lt;$30k)</SelectItem>
                  <SelectItem value="middle">Middle ($30k-$80k)</SelectItem>
                  <SelectItem value="high">High (&gt;$80k)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="extracurriculars">Extracurricular Activities</Label>
              <Input
                id="extracurriculars"
                type="number"
                min="0"
                max="10"
                value={formData.extracurriculars}
                onChange={(e) => updateFormData('extracurriculars', parseInt(e.target.value))}
              />
            </div>
          </div>

          {/* Lifestyle Factors */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="sleepHours">Sleep Hours/Night</Label>
              <Input
                id="sleepHours"
                type="number"
                min="0"
                max="24"
                value={formData.sleepHours}
                onChange={(e) => updateFormData('sleepHours', parseInt(e.target.value))}
              />
            </div>
            <div className="space-y-2">
              <Label>Internet Access</Label>
              <Select value={formData.internetAccess.toString()} onValueChange={(value) => updateFormData('internetAccess', value === 'true')}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="true">Yes</SelectItem>
                  <SelectItem value="false">No</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Device Access</Label>
              <Select value={formData.deviceAccess.toString()} onValueChange={(value) => updateFormData('deviceAccess', value === 'true')}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="true">Yes</SelectItem>
                  <SelectItem value="false">No</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Additional Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">Additional Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => updateFormData('notes', e.target.value)}
              placeholder="Any additional information about the student..."
              rows={3}
            />
          </div>

          <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
            Generate Performance Prediction
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};