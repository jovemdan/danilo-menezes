import Head from 'next/head'
import { Box, Heading, ListItem, Text, UnorderedList } from '@chakra-ui/react'
import { SelectedTitle } from '../components/common/selected-title'
import { company } from '../config/company'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Box as='section' mt='10'>
      <Heading as='h2' fontSize='xl' color='white' mb='3'>
        {title}
      </Heading>
      <Box color='gray.300' lineHeight='tall' sx={{ 'p + p': { mt: 3 } }}>
        {children}
      </Box>
    </Box>
  )
}

export default function Privacidade() {
  const { legalName, cnpj, city, state, email, product, privacyUpdatedAt } = company

  return (
    <>
      <Head>
        <title>Política de privacidade · {legalName}</title>
      </Head>

      <SelectedTitle title='Política de privacidade' />

      <Text mt='6' color='gray.400' fontSize='sm'>
        Última atualização: {privacyUpdatedAt}
      </Text>

      <Section title='Quem somos'>
        <Text>
          Esta política explica como a {legalName}, inscrita no CNPJ {cnpj}, com sede em {city}/{state},
          trata dados pessoais neste site e no {product}, plataforma de comunicação entre escolas, famílias
          e alunos, que inclui o envio de mensagens pelo WhatsApp.
        </Text>
      </Section>

      <Section title='Nosso papel no tratamento dos dados'>
        <Text>
          No {product}, a escola contratante é a controladora dos dados de alunos, responsáveis e equipe:
          é ela quem decide quais dados cadastrar e para quê. Nós atuamos como operadora, tratando esses
          dados apenas em nome da escola e conforme as instruções dela.
        </Text>
        <Text>
          Para os dados de quem visita este site ou entra em contato diretamente conosco, somos os controladores.
        </Text>
      </Section>

      <Section title='Quais dados tratamos'>
        <UnorderedList spacing='1'>
          <ListItem>Dados de cadastro informados pela escola: nome, e-mail, telefone e vínculo com alunos e turmas.</ListItem>
          <ListItem>Dados acadêmicos e de rotina escolar registrados pela escola, como comunicados, atividades e agenda.</ListItem>
          <ListItem>Mensagens trocadas pela plataforma e pelo WhatsApp, com data, hora e situação de entrega e leitura.</ListItem>
          <ListItem>Dados técnicos de uso, como registros de acesso, endereço IP e informações do navegador.</ListItem>
        </UnorderedList>
      </Section>

      <Section title='Para que usamos os dados'>
        <UnorderedList spacing='1'>
          <ListItem>Entregar comunicados, atividades e avisos da escola, inclusive pelo WhatsApp.</ListItem>
          <ListItem>Receber e encaminhar à escola as respostas e mensagens enviadas pelas famílias.</ListItem>
          <ListItem>Responder dúvidas sobre a rotina escolar por meio de assistente automatizado, com base nas informações cadastradas pela escola.</ListItem>
          <ListItem>Manter a segurança, prevenir fraudes e cumprir obrigações legais.</ListItem>
        </UnorderedList>
        <Text mt='3'>
          Mensagens pelo WhatsApp são enviadas apenas a quem a escola cadastrou e que concordou em recebê-las.
          É possível deixar de recebê-las a qualquer momento, pedindo à escola ou a nós.
        </Text>
      </Section>

      <Section title='Dados de crianças e adolescentes'>
        <Text>
          Dados de alunos menores de idade são tratados no melhor interesse deles, apenas para as finalidades
          escolares acima, sob responsabilidade da escola e com o consentimento dos pais ou responsáveis
          quando exigido pela Lei Geral de Proteção de Dados (Lei 13.709/2018).
        </Text>
      </Section>

      <Section title='Com quem compartilhamos'>
        <Text>Não vendemos dados pessoais. Compartilhamos apenas com fornecedores necessários para operar o serviço:</Text>
        <UnorderedList spacing='1' mt='3'>
          <ListItem>Meta Platforms, para o envio e o recebimento de mensagens pelo WhatsApp;</ListItem>
          <ListItem>provedores de hospedagem, banco de dados e infraestrutura em nuvem;</ListItem>
          <ListItem>provedores de inteligência artificial usados pelo assistente automatizado, que não podem usar os dados para outros fins.</ListItem>
        </UnorderedList>
        <Text mt='3'>
          Alguns desses fornecedores podem armazenar dados fora do Brasil, sempre com as salvaguardas exigidas pela LGPD.
          Também podemos compartilhar dados quando exigido por lei ou por ordem de autoridade competente.
        </Text>
      </Section>

      <Section title='Por quanto tempo guardamos'>
        <Text>
          Guardamos os dados enquanto a escola mantiver o contrato conosco ou pelo prazo que ela definir.
          Ao fim do contrato, os dados são excluídos ou devolvidos à escola, exceto o que precisarmos manter por obrigação legal.
        </Text>
      </Section>

      <Section title='Seus direitos'>
        <Text>
          Você pode pedir confirmação de que tratamos seus dados, acesso, correção, anonimização, portabilidade,
          exclusão e informações sobre compartilhamento, além de revogar consentimentos. Quando os dados forem
          tratados em nome de uma escola, encaminharemos o pedido a ela e apoiaremos a resposta.
        </Text>
      </Section>

      <Section title='Segurança'>
        <Text>
          Usamos medidas técnicas e organizacionais para proteger os dados, como conexões criptografadas,
          controle de acesso por perfil e registro de operações.
        </Text>
      </Section>

      <Section title='Contato'>
        <Text>
          Dúvidas e pedidos sobre seus dados: <Text as='span' color='white'>{email}</Text>.
        </Text>
        <Text>
          Esta política pode ser atualizada. A data da última atualização fica sempre no topo desta página.
        </Text>
      </Section>
    </>
  )
}
