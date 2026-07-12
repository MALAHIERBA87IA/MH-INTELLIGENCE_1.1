type NewsItem = {
  id: string;
  title: string;
  source: string;
  publishedAt: string;
  summary: string;
};

type ApiResponse = {
  noticias: NewsItem[];
  serverTimestamp: string;
  requestId: string;
};

type UiStatus = 'idle' | 'loading' | 'success' | 'error';

const statusPill = document.querySelector<HTMLDivElement>('#status-pill')!;
const serverTimestamp = document.querySelector<HTMLElement>('#server-timestamp')!;
const requestId = document.querySelector<HTMLElement>('#request-id')!;
const errorMessage = document.querySelector<HTMLParagraphElement>('#error-message')!;
const refreshButton = document.querySelector<HTMLButtonElement>('#refresh-button')!;
const cards = document.querySelector<HTMLDivElement>('#cards')!;

const statusLabels: Record<UiStatus, string> = {
  idle: 'REPOSO',
  loading: 'ACTUALIZANDO...',
  success: 'CONECTADO',
  error: 'ERROR / REINTENTAR'
};

function setStatus(status: UiStatus) {
  statusPill.className = `status-pill status-${status}`;
  statusPill.textContent = `Estado: ${statusLabels[status]}`;
  refreshButton.disabled = status === 'loading';
  refreshButton.textContent = status === 'loading' ? 'SINCRONIZANDO...' : 'ACTUALIZAR';
}

function renderNews(noticias: NewsItem[]) {
  cards.innerHTML = noticias.map((item) => `
    <article class="news-card">
      <div class="card-meta">
        <span>${escapeHtml(item.source)}</span>
        <time datetime="${escapeHtml(item.publishedAt)}">${new Date(item.publishedAt).toLocaleString('es-ES')}</time>
      </div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.summary)}</p>
    </article>
  `).join('');
}

async function fetchNews() {
  setStatus('loading');
  errorMessage.hidden = true;
  errorMessage.textContent = '';

  try {
    const response = await fetch('/api/news', { cache: 'no-store' });
    if (!response.ok) throw new Error(`API respondió con estado ${response.status}`);
    const data = await response.json() as ApiResponse;
    renderNews(data.noticias);
    serverTimestamp.textContent = data.serverTimestamp;
    requestId.textContent = data.requestId;
    setStatus('success');
  } catch (caughtError) {
    setStatus('error');
    errorMessage.hidden = false;
    errorMessage.textContent = caughtError instanceof Error ? caughtError.message : 'Error desconocido al actualizar.';
  } finally {
    refreshButton.disabled = false;
  }
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    "'": '&#39;',
    '"': '&quot;'
  })[character]!);
}

refreshButton.addEventListener('click', () => void fetchNews());
void fetchNews();
