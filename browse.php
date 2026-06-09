<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <title>Browse Portfolios - Mini Portfolio Vault</title>
    <meta name="description" content="Discover and explore employee portfolios and creative work">
    <meta name="keywords" content="browse, portfolio, talent, creative work, professionals">
    
    <!-- Open Graph -->
    <meta property="og:title" content="Browse Portfolios - Mini Portfolio Vault">
    <meta property="og:description" content="Discover and explore employee portfolios and creative work">
    
    <!-- Twitter -->
    <meta name="twitter:title" content="Browse Portfolios - Mini Portfolio Vault">
    <meta name="twitter:description" content="Discover and explore employee portfolios and creative work">

    <script src="https://resource.trickle.so/vendor_lib/unpkg/react@18/umd/react.production.min.js"></script>
    <script src="https://resource.trickle.so/vendor_lib/unpkg/react-dom@18/umd/react-dom.production.min.js"></script>
    <script src="https://resource.trickle.so/vendor_lib/unpkg/@babel/standalone/babel.min.js"></script>
    <script src="https://cdn.tailwindcss.com"></script>
    <link href="https://resource.trickle.so/vendor_lib/unpkg/lucide-static@0.516.0/font/lucide.css" rel="stylesheet">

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
    </style>

</head>
<body>
    <div id="root"></div>
    
    <script type="text/babel" src="components/BrowseHeader.js"></script>
    <script type="text/babel" src="components/PortfolioGrid.js"></script>
    <script type="text/babel" src="components/FilterSidebar.js"></script>
    <script type="text/babel" src="components/PortfolioCard.js"></script>
    <script type="text/babel" src="browse-app.js"></script>
</body>
</html>