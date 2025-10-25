import axios from 'axios'

export interface ArxivArticle {
  id: string
  title: string
  authors: string[]
  abstract: string
  published: string
  updated: string
  categories: string[]
  links: {
    pdf?: string
    abs?: string
  }
  doi?: string
  journal_ref?: string
  comment?: string
}

export interface ArxivSearchResponse {
  articles: ArxivArticle[]
  totalResults: number
  startIndex: number
  itemsPerPage: number
}

export interface SearchParams {
  query?: string
  author?: string
  category?: string
  start?: number
  maxResults?: number
  sortBy?: 'relevance' | 'lastUpdatedDate' | 'submittedDate'
  sortOrder?: 'ascending' | 'descending'
}

const ARXIV_API_BASE = 'http://export.arxiv.org/api/query'

export async function searchArxiv(params: SearchParams): Promise<ArxivSearchResponse> {
  const searchParams = new URLSearchParams()
  
  // Build search query
  let query = ''
  if (params.query) {
    query += `all:${params.query}`
  }
  if (params.author) {
    query += query ? `+AND+au:${params.author}` : `au:${params.author}`
  }
  if (params.category) {
    query += query ? `+AND+cat:${params.category}` : `cat:${params.category}`
  }
  
  if (query) {
    searchParams.append('search_query', query)
  }
  
  // Add other parameters
  searchParams.append('start', (params.start || 0).toString())
  searchParams.append('max_results', (params.maxResults || 10).toString())
  searchParams.append('sortBy', params.sortBy || 'relevance')
  searchParams.append('sortOrder', params.sortOrder || 'descending')

  try {
    const response = await axios.get(`${ARXIV_API_BASE}?${searchParams.toString()}`)
    return parseArxivResponse(response.data)
  } catch (error) {
    console.error('Error searching arXiv:', error)
    throw new Error('Failed to search arXiv')
  }
}

export async function getArxivArticle(id: string): Promise<ArxivArticle | null> {
  try {
    const searchParams = new URLSearchParams()
    searchParams.append('id_list', id)
    
    const response = await axios.get(`${ARXIV_API_BASE}?${searchParams.toString()}`)
    const parsed = parseArxivResponse(response.data)
    
    return parsed.articles.length > 0 ? parsed.articles[0] : null
  } catch (error) {
    console.error('Error fetching arXiv article:', error)
    return null
  }
}

function parseArxivResponse(xmlData: string): ArxivSearchResponse {
  // This is a simplified parser - in a production app, you'd want to use a proper XML parser
  const articles: ArxivArticle[] = []
  
  // Extract entries using regex (simplified approach)
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/g
  let match
  
  while ((match = entryRegex.exec(xmlData)) !== null) {
    const entry = match[1]
    const article = parseEntry(entry)
    if (article) {
      articles.push(article)
    }
  }
  
  // Extract total results from OpenSearch
  const totalResultsMatch = xmlData.match(/<opensearch:totalResults>(\d+)<\/opensearch:totalResults>/)
  const totalResults = totalResultsMatch ? parseInt(totalResultsMatch[1]) : articles.length
  
  const startIndexMatch = xmlData.match(/<opensearch:startIndex>(\d+)<\/opensearch:startIndex>/)
  const startIndex = startIndexMatch ? parseInt(startIndexMatch[1]) : 0
  
  const itemsPerPageMatch = xmlData.match(/<opensearch:itemsPerPage>(\d+)<\/opensearch:itemsPerPage>/)
  const itemsPerPage = itemsPerPageMatch ? parseInt(itemsPerPageMatch[1]) : 10
  
  return {
    articles,
    totalResults,
    startIndex,
    itemsPerPage
  }
}

function parseEntry(entry: string): ArxivArticle | null {
  try {
    // Extract title
    const titleMatch = entry.match(/<title>([\s\S]*?)<\/title>/)
    const title = titleMatch ? titleMatch[1].trim() : ''
    
    // Extract authors
    const authorRegex = /<author><name>([\s\S]*?)<\/name><\/author>/g
    const authors: string[] = []
    let authorMatch
    while ((authorMatch = authorRegex.exec(entry)) !== null) {
      authors.push(authorMatch[1].trim())
    }
    
    // Extract abstract
    const abstractMatch = entry.match(/<summary>([\s\S]*?)<\/summary>/)
    const abstract = abstractMatch ? abstractMatch[1].trim() : ''
    
    // Extract dates
    const publishedMatch = entry.match(/<published>([\s\S]*?)<\/published>/)
    const published = publishedMatch ? publishedMatch[1].trim() : ''
    
    const updatedMatch = entry.match(/<updated>([\s\S]*?)<\/updated>/)
    const updated = updatedMatch ? updatedMatch[1].trim() : ''
    
    // Extract categories
    const categoryRegex = /<category term="([^"]*)"[^>]*\/>/g
    const categories: string[] = []
    let categoryMatch
    while ((categoryMatch = categoryRegex.exec(entry)) !== null) {
      categories.push(categoryMatch[1])
    }
    
    // Extract ID
    const idMatch = entry.match(/<id>([\s\S]*?)<\/id>/)
    const id = idMatch ? idMatch[1].trim() : ''
    
    // Extract links
    const links: { pdf?: string; abs?: string } = {}
    const linkRegex = /<link[^>]*href="([^"]*)"[^>]*title="([^"]*)"[^>]*\/>/g
    let linkMatch
    while ((linkMatch = linkRegex.exec(entry)) !== null) {
      const href = linkMatch[1]
      const title = linkMatch[2]
      if (title === 'pdf') {
        links.pdf = href
      } else if (title === 'abs') {
        links.abs = href
      }
    }
    
    // Extract DOI
    const doiMatch = entry.match(/<arxiv:doi>([\s\S]*?)<\/arxiv:doi>/)
    const doi = doiMatch ? doiMatch[1].trim() : undefined
    
    // Extract journal reference
    const journalRefMatch = entry.match(/<arxiv:journal_ref>([\s\S]*?)<\/arxiv:journal_ref>/)
    const journal_ref = journalRefMatch ? journalRefMatch[1].trim() : undefined
    
    // Extract comment
    const commentMatch = entry.match(/<arxiv:comment>([\s\S]*?)<\/arxiv:comment>/)
    const comment = commentMatch ? commentMatch[1].trim() : undefined
    
    return {
      id,
      title,
      authors,
      abstract,
      published,
      updated,
      categories,
      links,
      doi,
      journal_ref,
      comment
    }
  } catch (error) {
    console.error('Error parsing entry:', error)
    return null
  }
}

export const ARXIV_CATEGORIES = {
  'cs.AI': 'Artificial Intelligence',
  'cs.CL': 'Computation and Language',
  'cs.CC': 'Computational Complexity',
  'cs.CE': 'Computational Engineering, Finance, and Science',
  'cs.CG': 'Computational Geometry',
  'cs.GT': 'Computer Science and Game Theory',
  'cs.CV': 'Computer Vision and Pattern Recognition',
  'cs.CY': 'Computers and Society',
  'cs.CR': 'Cryptography and Security',
  'cs.DS': 'Data Structures and Algorithms',
  'cs.DB': 'Databases',
  'cs.DL': 'Digital Libraries',
  'cs.DM': 'Discrete Mathematics',
  'cs.DC': 'Distributed, Parallel, and Cluster Computing',
  'cs.GL': 'General Literature',
  'cs.GR': 'Graphics',
  'cs.AR': 'Hardware Architecture',
  'cs.HC': 'Human-Computer Interaction',
  'cs.IR': 'Information Retrieval',
  'cs.IT': 'Information Theory',
  'cs.LG': 'Machine Learning',
  'cs.LO': 'Logic in Computer Science',
  'cs.MS': 'Mathematical Software',
  'cs.MA': 'Multiagent Systems',
  'cs.MM': 'Multimedia',
  'cs.NI': 'Networking and Internet Architecture',
  'cs.NE': 'Neural and Evolutionary Computing',
  'cs.NA': 'Numerical Analysis',
  'cs.OS': 'Operating Systems',
  'cs.OH': 'Other Computer Science',
  'cs.PF': 'Performance',
  'cs.PL': 'Programming Languages',
  'cs.RO': 'Robotics',
  'cs.SI': 'Social and Information Networks',
  'cs.SE': 'Software Engineering',
  'cs.SD': 'Sound',
  'cs.SC': 'Symbolic Computation',
  'math.AG': 'Algebraic Geometry',
  'math.AT': 'Algebraic Topology',
  'math.RT': 'Representation Theory',
  'math.AP': 'Analysis of PDEs',
  'math.CT': 'Category Theory',
  'math.CA': 'Classical Analysis and ODEs',
  'math.CO': 'Combinatorics',
  'math.AC': 'Commutative Algebra',
  'math.CV': 'Complex Variables',
  'math.DG': 'Differential Geometry',
  'math.DS': 'Dynamical Systems',
  'math.FA': 'Functional Analysis',
  'math.GM': 'General Mathematics',
  'math.GN': 'General Topology',
  'math.GT': 'Geometric Topology',
  'math.GR': 'Group Theory',
  'math.HO': 'History and Overview',
  'math.IT': 'Information Theory',
  'math.KT': 'K-Theory and Homology',
  'math.LO': 'Logic',
  'math.MP': 'Mathematical Physics',
  'math.MG': 'Metric Geometry',
  'math.NT': 'Number Theory',
  'math.NA': 'Numerical Analysis',
  'math.OA': 'Operator Algebras',
  'math.OC': 'Optimization and Control',
  'math.PR': 'Probability',
  'math.QA': 'Quantum Algebra',
  'math.SP': 'Spectral Theory',
  'math.ST': 'Statistics Theory',
  'math.SG': 'Symplectic Geometry',
}
