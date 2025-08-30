import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, PieChart, Pie, Cell, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

interface PerformanceChartsProps {
  prediction: any;
  historicalData?: any[];
}

export const PerformanceCharts = ({ prediction }: PerformanceChartsProps) => {
  // Generate sample historical data
  const historicalData = [
    { semester: 'Fall 2022', gpa: 3.2, attendance: 88, studyHours: 15 },
    { semester: 'Spring 2023', gpa: 3.4, attendance: 92, studyHours: 18 },
    { semester: 'Fall 2023', gpa: 3.6, attendance: 95, studyHours: 20 },
    { semester: 'Spring 2024', gpa: 3.7, attendance: 94, studyHours: 22 },
    { semester: 'Predicted', gpa: prediction.overallGPA, attendance: 96, studyHours: 25 },
  ];

  const subjectData = Object.entries(prediction.subjectPredictions).map(([subject, grade]) => ({
    subject: subject.charAt(0).toUpperCase() + subject.slice(1),
    grade: grade,
    target: 85
  }));

  const factorData = prediction.factors.map((factor: any) => ({
    factor: factor.name,
    impact: Math.abs(factor.impact),
    fill: factor.positive ? '#10b981' : '#ef4444'
  }));

  const riskData = [
    { name: 'Low Risk', value: prediction.riskLevel === 'low' ? 100 : 0, fill: '#10b981' },
    { name: 'Medium Risk', value: prediction.riskLevel === 'medium' ? 100 : 0, fill: '#f59e0b' },
    { name: 'High Risk', value: prediction.riskLevel === 'high' ? 100 : 0, fill: '#ef4444' },
  ];

  const radarData = [
    { subject: 'Math', current: prediction.subjectPredictions.math, target: 85 },
    { subject: 'Science', current: prediction.subjectPredictions.science, target: 85 },
    { subject: 'English', current: prediction.subjectPredictions.english, target: 85 },
    { subject: 'History', current: prediction.subjectPredictions.history, target: 85 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* GPA Trend */}
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-primary">GPA Trend Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={historicalData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="semester" />
              <YAxis domain={[0, 4]} />
              <Tooltip />
              <Line 
                type="monotone" 
                dataKey="gpa" 
                stroke="hsl(var(--primary))" 
                strokeWidth={3}
                dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Subject Performance */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-primary">Subject Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subjectData}>
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis dataKey="subject" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Bar dataKey="grade" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              <Bar dataKey="target" fill="hsl(var(--accent))" opacity={0.3} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Risk Assessment */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-primary">Risk Assessment</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={120}
                paddingAngle={5}
                dataKey="value"
              >
                {riskData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Factor Impact */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-primary">Factor Impact</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={factorData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
              <XAxis type="number" domain={[0, 20]} />
              <YAxis dataKey="factor" type="category" width={80} />
              <Tooltip />
              <Bar dataKey="impact" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Performance Radar */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-primary">Performance Radar</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis dataKey="subject" />
              <PolarRadiusAxis domain={[0, 100]} />
              <Radar
                name="Current"
                dataKey="current"
                stroke="hsl(var(--primary))"
                fill="hsl(var(--primary))"
                fillOpacity={0.3}
                strokeWidth={2}
              />
              <Radar
                name="Target"
                dataKey="target"
                stroke="hsl(var(--accent))"
                fill="hsl(var(--accent))"
                fillOpacity={0.1}
                strokeWidth={2}
                strokeDasharray="5 5"
              />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
};