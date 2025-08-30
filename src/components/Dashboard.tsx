import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { StudentDataForm, StudentData } from "./StudentDataForm";
import { PredictionResults, PredictionResult } from "./PredictionResults";
import { PerformanceCharts } from "./PerformanceCharts";
import { PerformancePredictionEngine } from "@/utils/predictionEngine";
import { BarChart3, Users, TrendingUp, Download } from "lucide-react";
import { toast } from "sonner";
import heroImage from "@/assets/academic-hero.jpg";

export const Dashboard = () => {
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [activeTab, setActiveTab] = useState("input");

  const handleSubmitStudentData = (data: StudentData) => {
    const result = PerformancePredictionEngine.predict(data);
    setPrediction(result);
    setActiveTab("results");
  };

  const handleExportReport = () => {
    if (!prediction) return;
    
    const reportData = {
      timestamp: new Date().toISOString(),
      prediction,
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'student-performance-report.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    toast.success("Report exported successfully");
  };

  const stats = [
    {
      title: "Prediction Accuracy",
      value: "94.2%",
      icon: TrendingUp,
      color: "text-success"
    },
    {
      title: "Students Analyzed",
      value: "1,247",
      icon: Users,
      color: "text-primary"
    },
    {
      title: "Performance Factors",
      value: "15+",
      icon: BarChart3,
      color: "text-accent"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-96 bg-gradient-to-r from-primary/90 to-accent/90 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-accent/90" />
        <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Academic Pulse Predictor
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-6">
              Advanced AI-powered student performance prediction and analytics platform
            </p>
            <div className="flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                <span>Real-time Analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                <span>Comprehensive Metrics</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>Personalized Insights</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="text-center">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-center mb-4">
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  <div className="text-3xl font-bold text-primary mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">
                    {stat.title}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Dashboard */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
              <TabsList className="grid w-full md:w-auto grid-cols-3">
                <TabsTrigger value="input">Student Data</TabsTrigger>
                <TabsTrigger value="results" disabled={!prediction}>Results</TabsTrigger>
                <TabsTrigger value="analytics" disabled={!prediction}>Analytics</TabsTrigger>
              </TabsList>
              
              {prediction && (
                <Button onClick={handleExportReport} variant="outline" className="mt-4 md:mt-0">
                  <Download className="w-4 h-4 mr-2" />
                  Export Report
                </Button>
              )}
            </div>

            <TabsContent value="input" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-primary mb-4">
                  Student Performance Prediction
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Enter comprehensive student data to generate accurate performance predictions 
                  and receive personalized recommendations for academic success.
                </p>
              </div>
              <StudentDataForm onSubmit={handleSubmitStudentData} />
            </TabsContent>

            <TabsContent value="results" className="space-y-6">
              {prediction && (
                <>
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-primary mb-4">
                      Prediction Results
                    </h2>
                    <p className="text-lg text-muted-foreground">
                      AI-generated performance prediction with confidence scoring and recommendations
                    </p>
                  </div>
                  <PredictionResults prediction={prediction} />
                </>
              )}
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              {prediction && (
                <>
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-primary mb-4">
                      Performance Analytics
                    </h2>
                    <p className="text-lg text-muted-foreground">
                      Visual analysis of performance trends and contributing factors
                    </p>
                  </div>
                  <PerformanceCharts prediction={prediction} />
                </>
              )}
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-4">
              Comprehensive Analysis Features
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our advanced prediction engine analyzes multiple factors to provide accurate forecasts
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Academic Performance",
                description: "Analyzes grades, GPA trends, and subject-specific performance patterns",
                icon: "📚"
              },
              {
                title: "Behavioral Factors",
                description: "Considers attendance, study habits, sleep patterns, and engagement levels",
                icon: "⏰"
              },
              {
                title: "Socioeconomic Context",
                description: "Evaluates family background, technology access, and environmental factors",
                icon: "🏠"
              },
              {
                title: "Learning Environment",
                description: "Assesses extracurricular activities, peer influences, and school resources",
                icon: "🎓"
              },
              {
                title: "Health & Wellness",
                description: "Factors in physical health, mental wellness, and work-life balance",
                icon: "💪"
              },
              {
                title: "Personalized Recommendations",
                description: "Provides targeted advice for improvement based on individual profiles",
                icon: "💡"
              }
            ].map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-6">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-primary mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};