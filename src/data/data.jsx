const projects = [
    {
        id: 1,
        type: 'Full Stack',
        title: 'API REST - Saas/ChatBoot agendamentos',
        description:
            'Agendamentos para escritorios em geral com sistema de login, cadastro, recuperação de senha, painel administrativo e cliente. Conectado com whatsapp para envio de mensagens automáticas. Gerenciamento de clientes, serviços e agendamentos.',
        techs: ['Java', 'Spring Boot', 'PostgreSQL', 'Docker', 'JWT', 'React'],
        media: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&h=400&fit=crop',
        mediaType: 'image', // 'image' | 'video' | 'gif'
        isPrivate: false,
        links: {
            github: 'https://github.com',
            demo: 'https://hellfy.com/',
            youtube: null,
        },
    },
    {
        id: 2,
        type: 'Full Stack',
        title: 'Sistema de Gestão Empresarial',
        description:
            'ERP completo com módulos de finanças, estoque, RH e relatórios. Arquitetura de microsserviços com comunicação via mensageria.',
        techs: ['Java', 'Spring Boot', 'RabbitMQ', 'PostgreSQL', 'React', 'Docker'],
        media: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
        mediaType: 'image',
        isPrivate: true,
        links: {
            github: null,
            demo: null,
            youtube: 'https://www.youtube.com/watch?v=exemplo',
        },
    },
];

export default projects;
