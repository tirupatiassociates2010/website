/**
 * Fee Structure Circular Diagram JavaScript
 * Handles interactive animations and step-by-step progression
 */

document.addEventListener('DOMContentLoaded', function() {
    const diagram = document.querySelector('.circular-diagram');
    if (!diagram) return;

    // Initialize diagram
    initializeDiagram();

    function initializeDiagram() {
        // Set up step indicators
        setupStepIndicators();

        // Set up node interactions
        setupNodeInteractions();

        // Start automatic progression
        startAutoProgression();

        // Initialize animations
        initializeAnimations();
    }

    function setupStepIndicators() {
        const stepDots = document.querySelectorAll('.step-dot');
        const diagramNodes = document.querySelectorAll('.diagram-node');

        stepDots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                activateStep(index + 1);
            });
        });
    }

    function setupNodeInteractions() {
        const nodes = document.querySelectorAll('.diagram-node');

        nodes.forEach((node, index) => {
            const circle = node.querySelector('.node-circle');

            // Hover effects
            node.addEventListener('mouseenter', () => {
                highlightNode(node);
                showNodeTooltip(node);
            });

            node.addEventListener('mouseleave', () => {
                unhighlightNode(node);
                hideNodeTooltip();
            });

            // Click to activate step
            node.addEventListener('click', () => {
                const step = parseInt(node.dataset.step);
                activateStep(step);
            });
        });
    }

    function activateStep(stepNumber) {
        // Update step indicators
        const stepDots = document.querySelectorAll('.step-dot');
        stepDots.forEach((dot, index) => {
            if (index + 1 === stepNumber) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });

        // Highlight corresponding node
        const nodes = document.querySelectorAll('.diagram-node');
        nodes.forEach(node => {
            const nodeStep = parseInt(node.dataset.step);
            if (nodeStep === stepNumber) {
                highlightNode(node);
                setTimeout(() => unhighlightNode(node), 2000);
            }
        });

        // Update legend based on step
        updateLegend(stepNumber);
    }

    function highlightNode(node) {
        const circle = node.querySelector('.node-circle');
        const glow = node.querySelector('.node-glow');

        circle.style.transform = 'scale(1.15)';
        circle.style.boxShadow = '0 15px 40px rgba(0, 0, 0, 0.4)';
        glow.style.animationDuration = '0.8s';
        glow.style.opacity = '0.8';

        // Animate connection arc
        const step = parseInt(node.dataset.step);
        animateConnectionArc(step);
    }

    function unhighlightNode(node) {
        const circle = node.querySelector('.node-circle');
        const glow = node.querySelector('.node-glow');

        circle.style.transform = 'scale(1)';
        circle.style.boxShadow = '';
        glow.style.animationDuration = '2s';
        glow.style.opacity = '0.3';
    }

    function animateConnectionArc(step) {
        const arcs = document.querySelectorAll('.connection-arc');
        arcs.forEach((arc, index) => {
            if (index + 1 === step) {
                arc.style.animationDuration = '1s';
                arc.style.strokeDasharray = '8, 2';
            } else {
                arc.style.animationDuration = '3s';
                arc.style.strokeDasharray = '8, 4';
            }
        });
    }

    function showNodeTooltip(node) {
        const label = node.querySelector('.node-label').textContent;
        const amount = node.querySelector('.node-amount').textContent;

        // Create tooltip element
        let tooltip = document.querySelector('.diagram-tooltip');
        if (!tooltip) {
            tooltip = document.createElement('div');
            tooltip.className = 'diagram-tooltip';
            tooltip.style.cssText = `
                position: absolute;
                background: rgba(0, 0, 0, 0.9);
                color: white;
                padding: 10px 15px;
                border-radius: 8px;
                font-size: 14px;
                pointer-events: none;
                z-index: 1000;
                opacity: 0;
                transition: opacity 0.3s ease;
                backdrop-filter: blur(10px);
                border: 1px solid rgba(255, 255, 255, 0.1);
            `;
            document.body.appendChild(tooltip);
        }

        tooltip.textContent = `${label}: ${amount}`;
        tooltip.style.opacity = '1';

        // Position tooltip
        const rect = node.getBoundingClientRect();
        tooltip.style.left = rect.left + rect.width / 2 - tooltip.offsetWidth / 2 + 'px';
        tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
    }

    function hideNodeTooltip() {
        const tooltip = document.querySelector('.diagram-tooltip');
        if (tooltip) {
            tooltip.style.opacity = '0';
            setTimeout(() => {
                if (tooltip.parentNode) {
                    tooltip.parentNode.removeChild(tooltip);
                }
            }, 300);
        }
    }

    function startAutoProgression() {
        let currentStep = 1;
        const totalSteps = 4;

        setInterval(() => {
            activateStep(currentStep);
            currentStep = currentStep >= totalSteps ? 1 : currentStep + 1;
        }, 4000); // Change step every 4 seconds
    }

    function updateLegend(step) {
        const legendItems = document.querySelectorAll('.legend-item');

        legendItems.forEach((item, index) => {
            if (index + 1 === step) {
                item.style.transform = 'translateY(-5px)';
                item.style.background = 'rgba(255, 122, 80, 0.1)';
                item.style.borderColor = 'rgba(255, 122, 80, 0.3)';
            } else {
                item.style.transform = 'translateY(0)';
                item.style.background = 'rgba(255, 255, 255, 0.05)';
                item.style.borderColor = 'rgba(255, 255, 255, 0.1)';
            }
        });
    }

    function initializeAnimations() {
        // Add entrance animations
        const nodes = document.querySelectorAll('.diagram-node');
        nodes.forEach((node, index) => {
            node.style.opacity = '0';
            node.style.transform = 'scale(0.8) translateY(20px)';

            setTimeout(() => {
                node.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
                node.style.opacity = '1';
                node.style.transform = 'scale(1) translateY(0)';
            }, index * 200);
        });

        // Animate center circle
        const centerCircle = document.querySelector('.center-circle');
        if (centerCircle) {
            centerCircle.style.animation = 'centerPulse 3s ease-in-out infinite';
        }

        // Add CSS animation for center pulse
        const style = document.createElement('style');
        style.textContent = `
            @keyframes centerPulse {
                0%, 100% {
                    transform: scale(1);
                    box-shadow: 0 15px 35px rgba(102, 126, 234, 0.4);
                }
                50% {
                    transform: scale(1.05);
                    box-shadow: 0 20px 45px rgba(102, 126, 234, 0.6);
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Add scroll-triggered animations
    const observerOptions = {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    const diagramContainer = document.querySelector('.fee-diagram-container');
    if (diagramContainer) {
        observer.observe(diagramContainer);
    }

    // Add CSS for scroll animation
    const scrollStyle = document.createElement('style');
    scrollStyle.textContent = `
        .fee-diagram-container {
            opacity: 0;
            transform: translateY(30px);
            transition: all 1s ease-out;
        }

        .fee-diagram-container.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(scrollStyle);
});

// Add particle animation enhancement
function enhanceParticleAnimation() {
    const particles = document.querySelectorAll('.flow-particle');

    particles.forEach((particle, index) => {
        // Randomize particle paths
        const angle = (index * 90) * (Math.PI / 180); // 90 degrees apart
        const radius = 80;

        particle.style.animationDelay = `${index * 0.5}s`;
        particle.style.setProperty('--angle', angle + 'rad');
        particle.style.setProperty('--radius', radius + 'px');
    });
}

// Initialize particle enhancement when DOM is ready
document.addEventListener('DOMContentLoaded', enhanceParticleAnimation);
