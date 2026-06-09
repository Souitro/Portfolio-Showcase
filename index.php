<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Mini Portfolio Vault - Showcase Your Work</title>
    <meta name="description" content="A centralized platform for employees to showcase their work and manage their profiles">
    <meta name="keywords" content="portfolio, showcase, employee, work, professional">
    
    <!-- Open Graph -->
    <meta property="og:title" content="Mini Portfolio Vault - Showcase Your Work">
    <meta property="og:description" content="A centralized platform for employees to showcase their work and manage their profiles">
    
    <!-- Twitter -->
    <meta name="twitter:title" content="Mini Portfolio Vault - Showcase Your Work">
    <meta name="twitter:description" content="A centralized platform for employees to showcase their work and manage their profiles">

    <script src="https://resource.trickle.so/vendor_lib/unpkg/react@18/umd/react.production.min.js"></script>
    <script src="https://resource.trickle.so/vendor_lib/unpkg/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="https://resource.trickle.so/vendor_lib/unpkg/@babel/standalone/babel.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://resource.trickle.so/vendor_lib/unpkg/lucide-static@0.516.0/font/lucide.css" rel="stylesheet">

    <!-- Predefined Tailwind CSS, use it as needed, or update base on your -->
    <style type="text/tailwindcss">
    @layer theme {
        :root {
            --primary-color: #6366f1;
            --secondary-color: #f8fafc;
            --accent-color: #10b981;
            --text-primary: #1f2937;
            --text-secondary: #6b7280;
            --border-color: #e5e7eb;
            --hover-bg: #f3f4f6;
        }
    }

    @layer base {
        body {
            font-family: 'Inter', system-ui, sans-serif;
            color: var(--text-primary);
        }
        
        h1, h2, h3, h4, h5, h6 {
            color: var(--text-primary);
            font-weight: 600;
        }
    }

    @layer components {
        .btn-primary {
            @apply px-6 py-3 bg-[var(--primary-color)] text-white rounded-lg font-medium hover:opacity-90 transition-all duration-200;
        }
        
        .btn-secondary {
            @apply px-6 py-3 bg-[var(--secondary-color)] text-[var(--text-primary)] rounded-lg font-medium border border-[var(--border-color)] hover:bg-[var(--hover-bg)] transition-all duration-200;
        }
        
        .card {
            @apply bg-white rounded-xl shadow-sm border border-[var(--border-color)] p-6;
        }
        
        .nav-item {
            @apply px-4 py-2 rounded-lg text-[var(--text-secondary)] hover:text-[var(--primary-color)] hover:bg-[var(--secondary-color)] transition-all duration-200;
        }
    }

    @layer utilities {
        .text-gradient {
            background: linear-gradient(135deg, var(--primary-color), var(--accent-color));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
    }
    </style>

</head>
<body>
    <div id="root"></div>
    
    <!-- No external 3D viewer needed -->
    
    <!-- Components -->
    <script type="text/babel" src="components/Header.js"></script>
    <script type="text/babel" src="components/LoginModal.js"></script>
    <script type="text/babel" src="components/PortfolioCard.js"></script>
    <script type="text/babel" src="components/ProfileEditor.js"></script>
    <script type="text/babel" src="components/EducationManager.js"></script>
    <script type="text/babel" src="components/SkillsManager.js"></script>
    <script type="text/babel" src="components/CertificationsManager.js"></script>
    <script type="text/babel" src="components/ProjectsManager.js"></script>
    <script type="text/babel" src="components/ExperienceManager.js"></script>
    <script type="text/babel" src="components/UserDashboard.js"></script>
    <script type="text/babel" src="utils/auth.js"></script>
    <script type="text/babel" src="app.js"></script>
</body>
</html>