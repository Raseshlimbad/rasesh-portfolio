export interface Move {
  from: string;
  to: string;
}

export interface MoveGroup {
  name: string;
  moves: readonly Move[];
}

/**
 * Every company address in the Search Console export was requested on
 * 26 December 2026. These answered with a permanent (301) redirect.
 */
export const addressesChecked = 220;

export const moveGroups: readonly MoveGroup[] = [
  {
    name: 'Blog and insights',
    moves: [
      { from: '/blog/author/vgd-technologies', to: '/blog' },
      { from: '/blog/category/cloud-infrastructure', to: '/blog' },
      { from: '/blog/category/digital-transformation', to: '/blog' },
      { from: '/blog/category/product-engineering', to: '/blog' },
      { from: '/blog/tag/ai', to: '/blog' },
      { from: '/blog/tag/architecture', to: '/blog' },
      { from: '/blog/tag/delivery', to: '/blog' },
      { from: '/insights', to: '/' },
      { from: '/insights/blog', to: '/blog' },
      { from: '/insights/blog/ai-avms', to: '/blog/ai-avms' },
      { from: '/insights/blog/ai-in-logistics', to: '/blog/ai-in-logistics' },
      { from: '/insights/blog/ai-in-retail', to: '/blog/ai-in-retail' },
      { from: '/insights/blog/android-app-vs-ios-app', to: '/blog/android-app-vs-ios-app' },
      { from: '/insights/blog/author/vgd-technologies', to: '/blog/author/vgd-technologies' },
      { from: '/insights/blog/category/product-engineering', to: '/blog/category/product-engineering' },
      { from: '/insights/blog/cloud-tms-migration', to: '/blog/cloud-tms-migration' },
      { from: '/insights/blog/custom-llms', to: '/blog/custom-llms' },
      { from: '/insights/blog/dispatch-math', to: '/blog/dispatch-math' },
      { from: '/insights/blog/ehr-iomt', to: '/blog/ehr-iomt' },
      { from: '/insights/blog/embedded-finance', to: '/blog/embedded-finance' },
      { from: '/insights/blog/headless-vs-monolithic', to: '/blog/headless-vs-monolithic' },
      { from: '/insights/blog/hipaa-telehealth', to: '/blog/hipaa-telehealth' },
      { from: '/insights/blog/how-to-build-ai-chatbot', to: '/blog/how-to-build-ai-chatbot' },
      { from: '/insights/blog/how-to-build-mobile-app', to: '/blog/how-to-build-mobile-app' },
      { from: '/insights/blog/iot-smart-buildings', to: '/blog/iot-smart-buildings' },
      { from: '/insights/blog/iot-telematics-roi', to: '/blog/iot-telematics-roi' },
      { from: '/insights/blog/it-ot-convergence', to: '/blog/it-ot-convergence' },
      { from: '/insights/blog/microservices-migration', to: '/blog/microservices-migration' },
      { from: '/insights/blog/mqtt-vs-opcua', to: '/blog/mqtt-vs-opcua' },
      { from: '/insights/blog/ndc-vs-gds', to: '/blog/ndc-vs-gds' },
      { from: '/insights/blog/omnichannel-inventory', to: '/blog/omnichannel-inventory' },
      { from: '/insights/blog/ota-duopoly', to: '/blog/ota-duopoly' },
      { from: '/insights/blog/predictive-maintenance', to: '/blog/predictive-maintenance' },
      { from: '/insights/blog/rets-vs-reso', to: '/blog/rets-vs-reso' },
      { from: '/insights/blog/samd-roadmap', to: '/blog/samd-roadmap' },
      { from: '/insights/blog/scaling-edtech', to: '/blog/scaling-edtech' },
      { from: '/insights/blog/scorm-vs-xapi', to: '/blog/scorm-vs-xapi' },
      { from: '/insights/blog/stripe-connect', to: '/blog/stripe-connect' },
      { from: '/insights/blog/tag/ai', to: '/blog/tag/ai' },
      { from: '/insights/tools', to: '/' },
      { from: '/insights/tools/devops-implementation', to: '/' },
      { from: '/insights/whitepapers', to: '/' },
    ],
  },
  {
    name: 'Service pages',
    moves: [
      { from: '/android-app-development', to: '/services/mobile-app' },
      { from: '/ar-vr-app-development', to: '/vgd-next/generative-ai' },
      { from: '/ios-app-development', to: '/services/mobile-app/ios-app-development' },
      { from: '/iot-app-development', to: '/vgd-next/ai-automation' },
      { from: '/prototype', to: '/services/ui-ux-strategy' },
      { from: '/services/cloud-and-devops', to: '/services/cloud-devops' },
      {
        from: '/services/cloud-and-devops/cloud-infrastructure-management',
        to: '/services/cloud-devops/cloud-infrastructure-management',
      },
      {
        from: '/services/cloud-and-devops/cloud-migration-services',
        to: '/services/cloud-devops/cloud-migration-services',
      },
      {
        from: '/services/cloud-and-devops/devops-implementation-services',
        to: '/services/cloud-devops/devops-implementation-services',
      },
      {
        from: '/services/product-engineering/api-integration',
        to: '/services/product-engineering/api-development-integration',
      },
      {
        from: '/services/product-engineering/custom-software',
        to: '/services/product-engineering/custom-software-development',
      },
      {
        from: '/services/product-engineering/devops-implementation-services',
        to: '/services/cloud-devops/devops-implementation-services',
      },
      { from: '/tablet-app-development', to: '/services/mobile-app' },
    ],
  },
  {
    name: 'AI and data pages',
    moves: [
      { from: '/vgd-next/automation', to: '/vgd-next/ai-automation' },
      {
        from: '/vgd-next/automation/conversational-ai-solutions',
        to: '/vgd-next/ai-automation/conversational-ai-solutions',
      },
      {
        from: '/vgd-next/automation/intelligent-automation-solutions',
        to: '/vgd-next/ai-automation/intelligent-automation-solutions',
      },
      { from: '/vgd-next/automation/voice-ai-solutions', to: '/vgd-next/ai-automation/voice-ai-solutions' },
      {
        from: '/vgd-next/automation/workflow-automation-solutions',
        to: '/vgd-next/ai-automation/workflow-automation-solutions',
      },
      {
        from: '/vgd-next/core-ml/mlops-data-engineering-solutions',
        to: '/vgd-next/data-infrastructure/mlops-data-engineering-solutions',
      },
      {
        from: '/vgd-next/data/data-engineering-solutions',
        to: '/vgd-next/data-infrastructure/data-engineering-solutions',
      },
      { from: '/vgd-next/generative-ai/custom-llm', to: '/vgd-next/generative-ai/custom-llm-development' },
    ],
  },
  {
    name: 'Hiring pages',
    moves: [
      { from: '/hire-talent/ai-ml-engineer', to: '/hire-ai-ml-engineers' },
      { from: '/hire-talent/full-stack-developer', to: '/hire-full-stack-developers' },
      { from: '/hire-talent/mobile-app-developer', to: '/hire-mobile-app-developers' },
      { from: '/hire-talent/nodejs-developers', to: '/hire-nodejs-developers' },
      { from: '/hire-talent/php-laravel-developers', to: '/hire-php-laravel-developers' },
      { from: '/hire-talent/python-developers', to: '/hire-python-developers' },
      { from: '/hire-talent/reactjs-developers', to: '/hire-reactjs-developers' },
      { from: '/hire-talent/ui-ux-designers', to: '/hire-ui-ux-designers' },
    ],
  },
  {
    name: 'Company and industry pages',
    moves: [
      { from: '/company/about-us', to: '/about-us' },
      { from: '/company/life', to: '/life-at-vgd' },
      { from: '/company/our-process', to: '/our-process' },
      { from: '/industries/digital-healthcare', to: '/industries/healthcare-pharma' },
      { from: '/industries/fintech-and-banking', to: '/industries/fintech-banking' },
      { from: '/industries/logistics', to: '/industries/logistics-transportation' },
      { from: '/industries/on-demand', to: '/industries/on-demand-solutions' },
      { from: '/industries/travel', to: '/industries/travel-hospitality' },
    ],
  },
];
