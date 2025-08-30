import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from "lucide-react";

export interface PredictionResult {
  overallGPA: number;
  confidence: number;
  riskLevel: 'low' | 'medium' | 'high';
  subjectPredictions: {
    math: number;
    science: number;
    english: number;
    history: number;
  };
  factors: {
    name: string;
    impact: number;
    positive: boolean;
  }[];
  recommendations: string[];
}

interface PredictionResultsProps {
  prediction: PredictionResult;
}

export const PredictionResults = ({ prediction }: PredictionResultsProps) => {
  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-success';
      case 'medium': return 'bg-warning';
      case 'high': return 'bg-destructive';
      default: return 'bg-muted';
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'low': return <CheckCircle className="w-4 h-4" />;
      case 'medium': return <AlertTriangle className="w-4 h-4" />;
      case 'high': return <TrendingDown className="w-4 h-4" />;
      default: return <TrendingUp className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Overall Prediction */}
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-primary">Performance Prediction</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">
                {prediction.overallGPA.toFixed(2)}
              </div>
              <div className="text-sm text-muted-foreground">Predicted GPA</div>
              <div className="mt-2">
                <Progress value={(prediction.overallGPA / 4.0) * 100} className="h-2" />
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">
                {prediction.confidence}%
              </div>
              <div className="text-sm text-muted-foreground">Confidence Level</div>
              <div className="mt-2">
                <Progress value={prediction.confidence} className="h-2" />
              </div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Badge variant="secondary" className={`${getRiskColor(prediction.riskLevel)} text-white`}>
                  {getRiskIcon(prediction.riskLevel)}
                  <span className="ml-1 capitalize">{prediction.riskLevel} Risk</span>
                </Badge>
              </div>
              <div className="text-sm text-muted-foreground">Academic Risk Level</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Subject Predictions */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-primary">Subject Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {Object.entries(prediction.subjectPredictions).map(([subject, grade]) => (
              <div key={subject} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium capitalize">{subject}</span>
                  <span className="font-bold text-primary">{grade.toFixed(1)}%</span>
                </div>
                <Progress value={grade} className="h-2" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Contributing Factors */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-primary">Key Factors</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {prediction.factors.map((factor, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <div className="flex items-center space-x-3">
                  {factor.positive ? (
                    <TrendingUp className="w-5 h-5 text-success" />
                  ) : (
                    <TrendingDown className="w-5 h-5 text-destructive" />
                  )}
                  <span className="font-medium">{factor.name}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`text-sm font-semibold ${factor.positive ? 'text-success' : 'text-destructive'}`}>
                    {factor.positive ? '+' : ''}{factor.impact.toFixed(1)}%
                  </span>
                  <Progress
                    value={Math.abs(factor.impact)}
                    className="w-16 h-2"
                  />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-primary">Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {prediction.recommendations.map((recommendation, index) => (
              <div key={index} className="flex items-start space-x-3 p-3 rounded-lg bg-secondary/30">
                <CheckCircle className="w-5 h-5 text-success mt-0.5 flex-shrink-0" />
                <span className="text-sm">{recommendation}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};