import { MessageCircle, Send } from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { useSearchParams, useParams } from 'react-router-dom'
import StatusMessage from '../components/StatusMessage'
import { useAuth } from '../hooks/useAuth'
import api, { getApiErrorMessage, resolveMediaUrl } from '../services/api'
import { formatDate } from '../utils/formatters'

function MessagesPage() {
  const { userId } = useParams(); const [params] = useSearchParams(); const productId = params.get('product_id'); const { user } = useAuth()
  const [conversations, setConversations] = useState([]); const [activeUser, setActiveUser] = useState(userId ? Number(userId) : null); const [thread, setThread] = useState([]); const [content, setContent] = useState(''); const [message, setMessage] = useState('')
  const loadConversations = useCallback(() => api.get('/messages/conversations').then(({ data }) => { setConversations(data.data ?? []); if (!activeUser && data.data?.[0]?.user) setActiveUser(data.data[0].user.id) }).catch((error) => setMessage(getApiErrorMessage(error))), [activeUser])
  const loadThread = useCallback(() => { if (!activeUser) return; const query = productId ? `?product_id=${productId}` : ''; api.get(`/messages/with/${activeUser}${query}`).then(({ data }) => setThread([...(data.data ?? [])].reverse())).catch((error) => setMessage(getApiErrorMessage(error))) }, [activeUser, productId])
  useEffect(() => { loadConversations() }, [loadConversations])
  useEffect(() => { loadThread() }, [loadThread])
  const send = async (event) => { event.preventDefault(); if (!content.trim() || !activeUser) return; try { await api.post('/messages', { recipient_id: activeUser, content, product_id: productId || null }); setContent(''); loadThread(); loadConversations() } catch (error) { setMessage(getApiErrorMessage(error)) } }
  const activeConversation = conversations.find((conversation) => conversation.user?.id === activeUser)
  return <section className="content-page"><div className="section-heading"><p className="eyebrow">Echanges</p><h1>Messagerie</h1></div><StatusMessage message={message} type="error" /><div className="messages-layout"><aside className="conversation-list"><h2>Conversations</h2>{conversations.map((conversation) => <button className={conversation.user?.id === activeUser ? 'active' : ''} key={`${conversation.user?.id}-${conversation.product?.id ?? 0}`} onClick={() => setActiveUser(conversation.user?.id)}><span className="avatar">{conversation.user?.profile_image ? <img alt="" src={resolveMediaUrl(conversation.user.profile_image)} /> : conversation.user?.name?.[0]}</span><span><strong>{conversation.user?.name}</strong><small>{conversation.product?.title || 'Discussion generale'}</small><em>{conversation.last_message?.content}</em></span>{conversation.unread_count > 0 && <b>{conversation.unread_count}</b>}</button>)}</aside><div className="thread-panel">{activeUser ? <><header><MessageCircle size={21} /><div><strong>{activeConversation?.user?.name || `Utilisateur #${activeUser}`}</strong><small>{activeConversation?.product?.title || (productId ? `Produit #${productId}` : 'Discussion')}</small></div></header><div className="message-thread">{thread.map((item) => <div className={`message-bubble ${item.sender?.id === user?.id ? 'mine' : ''}`} key={item.id}><p>{item.content}</p><small>{formatDate(item.created_at)}</small></div>)}</div><form className="message-composer" onSubmit={send}><textarea aria-label="Message" onChange={(event) => setContent(event.target.value)} placeholder="Ecrire un message..." rows="2" value={content} /><button className="primary-button" title="Envoyer" type="submit"><Send size={19} /><span className="sr-only">Envoyer</span></button></form></> : <div className="empty-state"><MessageCircle size={44} /><p>Selectionnez une conversation.</p></div>}</div></div></section>
}
export default MessagesPage
