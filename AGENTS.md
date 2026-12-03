# Artefatos compartilhados do Pertin

- Leia o [README](README.md) para as fontes oficiais e o fluxo de atualização dos submódulos.
- Este repositório contém planejamento compartilhado, não a instalação BMAD nem o código das aplicações.
- Preserve os identificadores de requisitos e histórias e as decisões confirmadas. O PRD final prevalece conforme registrado nos [épicos](epics.md).
- Use `platforms/android/` e `platforms/backoffice/` para complementos específicos. A UX Android existente é referência; não define automaticamente a UX web.
- Compartilhe diretrizes, especificações e tokens de referência do design system. Assets de execução, CSS, bundles e previews ficam em cada aplicação. Não faça o build depender de assets deste repositório.
- Não grave acompanhamento de sprint, evidências de teste ou histórias de implementação locais neste repositório. Use o repositório da aplicação responsável.
- Antes de editar em um submódulo com HEAD destacado, crie uma branch. Publique e revise primeiro a documentação; depois atualize o commit referenciado por cada aplicação.
- Links entre documentos deste repositório devem ser relativos. Para recursos de outras aplicações, use links GitHub com revisão explícita; evite caminhos que dependam da pasta de um desenvolvedor.
- Não modifique regras de negócio ou marque histórias como concluídas durante tarefas de organização documental.
