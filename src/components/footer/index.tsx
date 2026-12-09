import NextLink from 'next/link'
import { Box, Flex, Link, Text } from '@chakra-ui/react'
import { company } from '../../config/company'

export function Footer() {
  return (
    <Box
      as='footer'
      mt='24'
      py='8'
      borderTop='1px solid'
      borderColor='whiteAlpha.200'
      color='gray.400'
      fontSize='sm'
    >
      <Flex direction='column' gap='1'>
        <Text color='gray.200' fontWeight='semibold'>
          {company.legalName}
        </Text>
        <Text>CNPJ {company.cnpj} · {company.city}/{company.state}</Text>
        <Flex gap='4' wrap='wrap'>
          <Link href={`mailto:${company.email}`} _hover={{ color: '#FF9900' }}>
            {company.email}
          </Link>
          <Link as={NextLink} href='/privacidade' _hover={{ color: '#FF9900' }}>
            Política de privacidade
          </Link>
        </Flex>
      </Flex>
    </Box>
  )
}
