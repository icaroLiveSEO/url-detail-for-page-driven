import {
    ArrowLeft,
    ExternalLink,
    Copy,
    AlertTriangle,
    CheckCircle,
    Clock,
    FileText,
    ImageIcon,
    Search,
    TrendingUp,
    Zap,
    Info,
    XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';

export default function Component() {
    const urlData = {
        url: 'https://liveseo.com.br/videos-de-seo/',
        protocol: 'HTTPS',
        depth: 1,
        contentType: 'text/html',
        statusCode: 200,
        downloadTime: '157.00ms',
        fileSize: '114.28KB',
        title: 'Webinars - Agência liveSEO',
        description: 'Webinars Archive - Agência liveSEO',
        onSitemap: true,
        canonical: 'https://liveseo.com.br/videos-de-seo/',
    };

    const tasks = [
        {
            id: 1,
            type: 'critical',
            title: 'Missing H1 Heading',
            description:
                'A página não possui um cabeçalho H1, o que é crucial para a estrutura e relevância do conteúdo para os motores de busca.',
            impact: 'SEO',
            priority: 'High',
        },
        {
            id: 2,
            type: 'critical',
            title: 'Broken Internal Link',
            description:
                'Um link interno na página está quebrado, prejudicando a navegação do usuário e a capacidade dos motores de busca de rastrear o site.',
            impact: 'Usability',
            priority: 'High',
        },
        {
            id: 3,
            type: 'warning',
            title: 'Optimize short titles',
            description:
                'Títulos curtos (abaixo de 40 caracteres) não transmitem informações suficientes sobre o conteúdo da página, prejudicando a relevância percebida pelo Google e pelos usuários, e impactando negativamente o rastreamento e o ranking.',
            impact: 'SEO',
            priority: 'Medium',
        },
        {
            id: 4,
            type: 'warning',
            title: 'Images above 100 kb',
            description:
                'Imagens acima de 100 kb causam lentidão no desempenho do site (especialmente na métrica LCP). Além disso, arquivos muito pesados podem comprometer a cota diária de rastreamento.',
            impact: 'Performance',
            priority: 'Medium',
        },
        {
            id: 5,
            type: 'info',
            title: 'Missing Meta Description',
            description:
                'A meta descrição está ausente. Embora não seja um fator de ranqueamento direto, uma boa meta descrição pode aumentar a taxa de cliques (CTR) nos resultados de busca.',
            impact: 'CTR',
            priority: 'Low',
        },
        {
            id: 6,
            type: 'info',
            title: 'Low Word Count',
            description:
                'O conteúdo da página tem poucas palavras (menos de 300). Páginas com conteúdo mais robusto tendem a ranquear melhor para termos de busca relevantes.',
            impact: 'Content',
            priority: 'Low',
        },
    ];

    const getStatusIcon = (type: string) => {
        switch (type) {
            case 'critical':
                return <XCircle className="h-4 w-4" />;
            case 'warning':
                return <AlertTriangle className="h-4 w-4" />;
            case 'info':
                return <Info className="h-4 w-4" />;
            case 'success':
                return <CheckCircle className="h-4 w-4" />;
            default:
                return <Info className="h-4 w-4" />;
        }
    };

    const getStatusBadge = (type: string) => {
        switch (type) {
            case 'critical':
                return 'bg-red-100 text-red-800 border-red-200';
            case 'warning':
                return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            case 'info':
                return 'bg-blue-100 text-blue-800 border-blue-200';
            case 'success':
                return 'bg-green-100 text-green-800 border-green-200';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center space-x-4">
                            <Button
                                variant="ghost"
                                size="sm"
                                className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                            >
                                <ArrowLeft className="h-4 w-4" />
                                <span>Return</span>
                            </Button>
                            <Separator orientation="vertical" className="h-6" />
                            <div className="flex items-center space-x-2 text-sm text-gray-500">
                                <span className="text-orange-600 font-medium">
                                    JourneySEO
                                </span>
                                <span>/</span>
                                <span>liveseo</span>
                                <span>/</span>
                                <span className="text-gray-900 font-medium">
                                    URL Details
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* URL Header Card */}
                <Card className="mb-8 border-0 shadow-sm">
                    <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center space-x-2 mb-4">
                                    <Badge
                                        variant="secondary"
                                        className="bg-green-100 text-green-800 border-green-200 font-medium"
                                    >
                                        {urlData.statusCode}
                                    </Badge>
                                    <Badge
                                        variant="outline"
                                        className="border-gray-300 text-gray-700 font-medium"
                                    >
                                        {urlData.contentType}
                                    </Badge>
                                    <Badge
                                        variant="outline"
                                        className="border-gray-300 text-gray-700 font-medium"
                                    >
                                        {urlData.protocol}
                                    </Badge>
                                </div>
                                <CardTitle className="text-xl font-semibold text-gray-900 break-all mb-4">
                                    {urlData.url}
                                </CardTitle>
                                <div className="flex items-center space-x-6 text-sm text-gray-600">
                                    <div className="flex items-center space-x-2">
                                        <Clock className="h-4 w-4 text-gray-400" />
                                        <span className="font-medium">
                                            {urlData.downloadTime}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <FileText className="h-4 w-4 text-gray-400" />
                                        <span className="font-medium">
                                            {urlData.fileSize}
                                        </span>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <TrendingUp className="h-4 w-4 text-gray-400" />
                                        <span className="font-medium">
                                            Depth: {urlData.depth}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-2 ml-4 flex-shrink-0">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors"
                                >
                                    <Copy className="h-4 w-4 mr-2" />
                                    Copy URL
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="border-gray-300 text-gray-700 hover:bg-gray-50 hover:border-gray-400 transition-colors"
                                >
                                    <ExternalLink className="h-4 w-4 mr-2" />
                                    Open
                                </Button>
                            </div>
                        </div>
                    </CardHeader>
                </Card>

                <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
                    {/* Main Content */}
                    <div className="xl:col-span-3 space-y-6">
                        {/* Quick Metrics */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-600 mb-1">
                                                Crawl Depth
                                            </p>
                                            <p className="text-2xl font-bold text-gray-900">
                                                {urlData.depth}
                                            </p>
                                            <p className="text-xs text-green-600 mt-1 font-medium">
                                                Good
                                            </p>
                                        </div>
                                        <div className="h-12 w-12 bg-orange-100 rounded-lg flex items-center justify-center">
                                            <Zap className="h-6 w-6 text-orange-600" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-gray-600 mb-1">
                                                Web Vitals
                                            </p>
                                            <p className="text-2xl font-bold text-gray-900">
                                                Em breve
                                            </p>
                                            <p className="text-xs text-gray-500 mt-1 font-medium">
                                                Coming soon
                                            </p>
                                        </div>
                                        <div className="h-12 w-12 bg-gray-100 rounded-lg flex items-center justify-center">
                                            <TrendingUp className="h-6 w-6 text-gray-400" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-sm hover:shadow-md transition-shadow sm:col-span-2 lg:col-span-1">
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between mb-3">
                                        <div>
                                            <p className="text-sm font-medium text-gray-600 mb-1">
                                                SEO Health
                                            </p>
                                            <p className="text-2xl font-bold text-gray-400">
                                                X / 100
                                            </p>
                                        </div>
                                        <div className="h-12 w-12 bg-gray-100 rounded-lg flex items-center justify-center">
                                            <TrendingUp className="h-6 w-6 text-gray-400" />
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <div className="flex-1">
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div
                                                    className="bg-gray-300 h-2 rounded-full"
                                                    style={{ width: '0%' }}
                                                ></div>
                                            </div>
                                        </div>
                                        <Badge
                                            variant="secondary"
                                            className="ml-3 bg-gray-100 text-gray-700 border-gray-200 text-xs font-medium"
                                        >
                                            SOON
                                        </Badge>
                                    </div>
                                </CardContent>
                            </Card>
                        </div>

                        {/* Tasks and Issues */}
                        <Card className="border-0 shadow-sm">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle className="flex items-center space-x-2 text-lg">
                                            <AlertTriangle className="h-5 w-5 text-orange-500" />
                                            <span>Issues Found</span>
                                        </CardTitle>
                                        <CardDescription className="text-gray-600">
                                            {tasks.length} issue
                                            {tasks.length !== 1 ? 's' : ''}{' '}
                                            detected for this URL
                                        </CardDescription>
                                    </div>
                                    <div className="flex items-center space-x-2">
                                        <Badge
                                            variant="secondary"
                                            className="bg-red-100 text-red-800 border-red-200 font-medium"
                                        >
                                            {
                                                tasks.filter(
                                                    (t) => t.type === 'critical'
                                                ).length
                                            }{' '}
                                            Critical
                                        </Badge>
                                        <Badge
                                            variant="secondary"
                                            className="bg-yellow-100 text-yellow-800 border-yellow-200 font-medium"
                                        >
                                            {
                                                tasks.filter(
                                                    (t) => t.type === 'warning'
                                                ).length
                                            }{' '}
                                            Warning
                                        </Badge>
                                        <Badge
                                            variant="secondary"
                                            className="bg-blue-100 text-blue-800 border-blue-200 font-medium"
                                        >
                                            {
                                                tasks.filter(
                                                    (t) => t.type === 'info'
                                                ).length
                                            }{' '}
                                            Info
                                        </Badge>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {tasks.map((task) => (
                                    <div
                                        key={task.id}
                                        className={`border rounded-lg p-4 transition-colors ${
                                            task.type === 'critical'
                                                ? 'bg-red-50 border-red-200 hover:bg-red-100/50'
                                                : task.type === 'warning'
                                                ? 'bg-yellow-50 border-yellow-200 hover:bg-yellow-100/50'
                                                : 'bg-blue-50 border-blue-200 hover:bg-blue-100/50'
                                        }`}
                                    >
                                        <div className="flex items-start space-x-3">
                                            {task.type === 'critical' && (
                                                <XCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                                            )}
                                            {task.type === 'warning' && (
                                                <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5 flex-shrink-0" />
                                            )}
                                            {task.type === 'info' && (
                                                <Info className="h-5 w-5 text-blue-500 mt-0.5 flex-shrink-0" />
                                            )}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center justify-between mb-2">
                                                    <h4 className="text-sm font-semibold text-gray-900">
                                                        {task.title}
                                                    </h4>
                                                    <div className="flex items-center space-x-2">
                                                        <Badge
                                                            variant="outline"
                                                            className="text-xs border-gray-300 text-gray-700"
                                                        >
                                                            {task.impact}
                                                        </Badge>
                                                        <Badge
                                                            variant="secondary"
                                                            className={`text-xs font-medium ${
                                                                task.type ===
                                                                'critical'
                                                                    ? 'bg-red-100 text-red-800 border-red-200'
                                                                    : task.type ===
                                                                      'warning'
                                                                    ? 'bg-yellow-100 text-yellow-800 border-yellow-200'
                                                                    : 'bg-blue-100 text-blue-800 border-blue-200'
                                                            }`}
                                                        >
                                                            {task.priority}
                                                        </Badge>
                                                    </div>
                                                </div>
                                                <p className="text-sm text-gray-600 leading-relaxed mb-3">
                                                    {task.description}
                                                </p>
                                                <div>
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className={`
                                                          font-medium transition-colors
                                                          ${
                                                              task.type ===
                                                              'critical'
                                                                  ? 'text-red-700 border-red-300 hover:bg-red-100 hover:border-red-400'
                                                                  : ''
                                                          }
                                                          ${
                                                              task.type ===
                                                              'warning'
                                                                  ? 'text-yellow-700 border-yellow-300 hover:bg-yellow-100 hover:border-yellow-400'
                                                                  : ''
                                                          }
                                                          ${
                                                              task.type ===
                                                              'info'
                                                                  ? 'text-blue-700 border-blue-300 hover:bg-blue-100 hover:border-blue-400'
                                                                  : ''
                                                          }
                                                          bg-transparent
                                                        `}
                                                    >
                                                        View Solution
                                                    </Button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </CardContent>
                        </Card>

                        {/* Tabs Section */}
                        <Card className="border-0 shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg">
                                    Analysis Details
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <Tabs defaultValue="gsc" className="w-full">
                                    <TabsList className="grid w-full grid-cols-2">
                                        <TabsTrigger value="gsc">
                                            GSC Results
                                        </TabsTrigger>
                                        <TabsTrigger value="headings">
                                            Headings
                                        </TabsTrigger>
                                    </TabsList>
                                    <TabsContent value="gsc" className="mt-6">
                                        <div className="text-center py-12">
                                            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                                <Search className="h-8 w-8 text-gray-400" />
                                            </div>
                                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                                No Google Search Console
                                                Integration
                                            </h3>
                                            <p className="text-gray-600 mb-6 max-w-md mx-auto">
                                                To view your search performance
                                                data, please set up Google
                                                Search Console integration
                                            </p>
                                            <Button className="bg-orange-600 hover:bg-orange-700 transition-colors">
                                                Set up Integration
                                            </Button>
                                        </div>
                                    </TabsContent>
                                    <TabsContent
                                        value="headings"
                                        className="mt-6"
                                    >
                                        <div className="text-center py-12">
                                            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                                                <FileText className="h-8 w-8 text-gray-400" />
                                            </div>
                                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                                No Headings Found
                                            </h3>
                                            <p className="text-gray-600">
                                                This resource doesn't contain
                                                any heading elements to analyze.
                                            </p>
                                        </div>
                                    </TabsContent>
                                </Tabs>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* SEO Information */}
                        <Card className="border-0 shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg">
                                    SEO Information
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-3">
                                    <div className="py-2 border-b border-gray-100">
                                        <span className="text-sm font-medium text-gray-600 block mb-1">
                                            Title
                                        </span>
                                        <div className="flex items-center space-x-2">
                                            <Info className="h-4 w-4 text-gray-400" />
                                            <span className="text-sm text-gray-500">
                                                Data not found
                                            </span>
                                        </div>
                                    </div>
                                    <div className="py-2 border-b border-gray-100">
                                        <span className="text-sm font-medium text-gray-600 block mb-1">
                                            Description
                                        </span>
                                        <div className="flex items-center space-x-2">
                                            <Info className="h-4 w-4 text-gray-400" />
                                            <span className="text-sm text-gray-500">
                                                Data not found
                                            </span>
                                        </div>
                                    </div>
                                    <div className="py-2">
                                        <span className="text-sm font-medium text-gray-600 block mb-1">
                                            On Sitemap
                                        </span>
                                        <div className="flex items-center space-x-2">
                                            {urlData.onSitemap ? (
                                                <>
                                                    <CheckCircle className="h-4 w-4 text-green-500" />
                                                    <span className="text-sm text-green-600 font-medium">
                                                        Yes
                                                    </span>
                                                </>
                                            ) : (
                                                <>
                                                    <XCircle className="h-4 w-4 text-red-500" />
                                                    <span className="text-sm text-red-600 font-medium">
                                                        No
                                                    </span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Technical Details */}
                        <Card className="border-0 shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-lg">
                                    Technical Details
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="space-y-3">
                                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                        <span className="text-sm font-medium text-gray-600">
                                            Protocol
                                        </span>
                                        <Badge
                                            variant="outline"
                                            className="bg-green-50 text-green-700 border-green-200 font-medium"
                                        >
                                            {urlData.protocol}
                                        </Badge>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                        <span className="text-sm font-medium text-gray-600">
                                            Status Code
                                        </span>
                                        <Badge
                                            variant="outline"
                                            className="bg-green-50 text-green-700 border-green-200 font-medium"
                                        >
                                            {urlData.statusCode}
                                        </Badge>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                        <span className="text-sm font-medium text-gray-600">
                                            Content Type
                                        </span>
                                        <span className="text-sm text-gray-900 font-medium">
                                            {urlData.contentType}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                        <span className="text-sm font-medium text-gray-600">
                                            Crawl Depth
                                        </span>
                                        <span className="text-sm text-gray-900 font-medium">
                                            {urlData.depth}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                        <span className="text-sm font-medium text-gray-600">
                                            Download Time
                                        </span>
                                        <span className="text-sm text-gray-900 font-medium">
                                            {urlData.downloadTime}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                        <span className="text-sm font-medium text-gray-600">
                                            File Size
                                        </span>
                                        <span className="text-sm text-gray-900 font-medium">
                                            {urlData.fileSize}
                                        </span>
                                    </div>
                                    <div className="flex justify-between items-center py-2 border-b border-gray-100">
                                        <span className="text-sm font-medium text-gray-600">
                                            Canonical URL
                                        </span>
                                        <a
                                            href={urlData.canonical}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-sm text-blue-600 hover:text-blue-700 hover:underline flex items-center space-x-1 transition-colors"
                                        >
                                            <span>
                                                {
                                                    urlData.canonical.split(
                                                        '/'
                                                    )[2]
                                                }
                                                ...
                                            </span>
                                            <ExternalLink className="h-3 w-3" />
                                        </a>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
